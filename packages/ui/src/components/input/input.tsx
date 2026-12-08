"use client"
import { Input as BaseInput } from "@base-ui/react/input"
import clsx from "clsx"
import { useEffect, useId, useImperativeHandle, useRef, useState } from "react"
import { EyeIcon, EyeOffIcon } from "../icons"
import styles from "./input.module.scss"
import type { InputProps } from "./input.types"

export const Input = ({
  label,
  description,
  error,
  size = "md",
  startAdornment,
  endAdornment,
  className,
  controlClassName,
  inputClassName,
  labelClassName,
  showPasswordLabel = "Показать пароль",
  hidePasswordLabel = "Скрыть пароль",
  ref,
  type,
  value,
  defaultValue,
  onChange,
  id: idProp,
  required,
  disabled,
  readOnly,
  "aria-describedby": ariaDescribedBy,
  ...inputProps
}: InputProps) => {
  const generatedId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [uncontrolledFilled, setUncontrolledFilled] = useState(String(defaultValue ?? "") !== "")
  const isPassword = type === "password"
  // Глазок нужен, только когда в поле есть текст.
  const filled = value !== undefined ? String(value) !== "" : uncontrolledFilled
  const showPasswordToggle = isPassword && filled
  // Поле опустело (в том числе снаружи: очистка value) — следующий пароль снова
  // вводится скрытым.
  if (!filled && passwordVisible) setPasswordVisible(false)
  // Сброс формы не вызывает onChange, поэтому слушаем его отдельно.
  useEffect(() => {
    if (!isPassword) return

    const handleReset = (event: Event) => {
      const input = inputRef.current
      if (!input || event.target !== input.form) return
      // Значение меняется уже после события, а сам сброс могут отменить.
      setTimeout(() => {
        if (event.defaultPrevented) return
        setUncontrolledFilled(input.value !== "")
        setPasswordVisible(false)
      })
    }

    document.addEventListener("reset", handleReset, true)
    return () => document.removeEventListener("reset", handleReset, true)
  }, [isPassword])
  // Отдаём наружу ref на <input>, не теряя внутренний.
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)
  const inputId = idProp ?? generatedId
  const descriptionId = `${generatedId}-description`
  const errorId = `${generatedId}-error`
  const hasError = Boolean(error)
  // Ошибка заменяет пояснение, чтобы скринридер не читал оба текста подряд.
  const describedBy = clsx(ariaDescribedBy, hasError ? errorId : description && descriptionId)

  return (
    <div className={clsx(styles.field, className)} data-size={size}>
      {label ? (
        <label htmlFor={inputId} className={clsx(styles.label, labelClassName)}>
          {label}
          {/* Скринридеру не нужна: об обязательности сообщает поле. */}
          {required ? (
            <span className={styles.required} aria-hidden>
              *
            </span>
          ) : null}
        </label>
      ) : null}
      <div
        className={clsx(styles.control, controlClassName)}
        data-invalid={hasError ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        data-readonly={readOnly ? "" : undefined}
        data-start={startAdornment ? "" : undefined}
        data-end={endAdornment || showPasswordToggle ? "" : undefined}
        // Клик по рамке или иконке ставит курсор в поле. Кнопки и ссылки внутри
        // вставок работают как обычно.
        onMouseDown={(event) => {
          const target = event.target as HTMLElement
          if (target === inputRef.current || target.closest("button, a")) return
          event.preventDefault()
          inputRef.current?.focus()
        }}
      >
        {startAdornment ? <span className={styles.adornment}>{startAdornment}</span> : null}
        <BaseInput
          {...inputProps}
          ref={inputRef}
          value={value}
          defaultValue={defaultValue}
          onChange={(event) => {
            const isEmpty = event.target.value === ""
            setUncontrolledFilled(!isEmpty)
            // Очистили поле — следующий пароль снова вводится скрытым.
            if (isEmpty) setPasswordVisible(false)
            onChange?.(event)
          }}
          type={showPasswordToggle && passwordVisible ? "text" : type}
          id={inputId}
          className={clsx(styles.input, inputClassName)}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={describedBy || undefined}
        />
        {endAdornment ? <span className={styles.adornment}>{endAdornment}</span> : null}
        {showPasswordToggle ? (
          <button
            type="button"
            className={styles.toggle}
            // Имя кнопки меняется вместе с состоянием, aria-pressed не нужен.
            aria-label={passwordVisible ? hidePasswordLabel : showPasswordLabel}
            disabled={disabled}
            onClick={(event) => {
              setPasswordVisible((visible) => !visible)
              // Мышь и касание (detail > 0) возвращают курсор в поле, чтобы можно
              // было продолжить ввод. С клавиатуры (detail 0) фокус остаётся на кнопке.
              if (event.detail > 0) inputRef.current?.focus()
            }}
          >
            {passwordVisible ? EyeOffIcon : EyeIcon}
          </button>
        ) : null}
      </div>
      {hasError ? (
        <p id={errorId} role="alert" className={styles.error}>
          {error}
        </p>
      ) : description ? (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
