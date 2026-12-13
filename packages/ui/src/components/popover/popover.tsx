"use client"
import { Popover as BasePopover } from "@base-ui/react/popover"
import clsx from "clsx"
import { useRef } from "react"
import styles from "./popover.module.scss"
import type { PopoverProps } from "./popover.types"

const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex]"

// Только то, на что фокус действительно встанет: не отключённое и не скрытое.
const getTabbable = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(':disabled, [type="hidden"]') &&
      element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility !== "hidden",
  )

export const Popover = ({
  trigger,
  children,
  title,
  description,
  "aria-label": ariaLabel,
  side = "bottom",
  align = "center",
  arrow = true,
  sideOffset = arrow ? 10 : 6,
  closeLabel = "Закрыть",
  className,
  titleClassName,
  descriptionClassName,
  arrowClassName,
  ...rootProps
}: PopoverProps) => {
  const popupRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  const getInitialFocus = (openType: string) => {
    const body = bodyRef.current
    if (!body || openType === "touch") return popupRef.current

    const tabbable = getTabbable(body)
    const field = tabbable.find((element) => element.matches("input, select, textarea"))
    if (field) return field

    // Длинный текст: фокус на прокручиваемый блок, чтобы сразу работали стрелки.
    if (body.scrollHeight > body.clientHeight) {
      body.tabIndex = 0
      body.setAttribute("role", "group")
      // Блок называется так же, как окно.
      for (const name of ["aria-label", "aria-labelledby"]) {
        const value = popupRef.current?.getAttribute(name)
        if (value) body.setAttribute(name, value)
      }
      return body
    }

    // Без своих элементов — на окно, а не на скрытую кнопку закрытия.
    return tabbable[0] ?? popupRef.current
  }

  return (
    <BasePopover.Root {...rootProps}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner
          className={styles.positioner}
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={8}
        >
          <BasePopover.Popup
            ref={popupRef}
            className={clsx(styles.popup, className)}
            aria-label={ariaLabel}
            initialFocus={getInitialFocus}
          >
            {arrow ? <BasePopover.Arrow className={clsx(styles.arrow, arrowClassName)} /> : null}
            {/* Прокручивается только содержимое: иначе обрезалась бы стрелка. */}
            <div ref={bodyRef} className={styles.body}>
              {title ? (
                <BasePopover.Title className={clsx(styles.title, titleClassName)}>
                  {title}
                </BasePopover.Title>
              ) : null}
              {description ? (
                <BasePopover.Description className={clsx(styles.description, descriptionClassName)}>
                  {description}
                </BasePopover.Description>
              ) : null}
              {children}
            </div>
            {/* Для скринридера и клавиатуры; видна только в фокусе. */}
            <BasePopover.Close className={styles.close}>{closeLabel}</BasePopover.Close>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}
