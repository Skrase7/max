"use client"
import { Switch as BaseSwitch } from "@base-ui/react/switch"
import clsx from "clsx"
import { useId } from "react"
import styles from "./switch.module.scss"
import type { SwitchProps } from "./switch.types"

export const Switch = ({
  label,
  description,
  size = "md",
  className,
  trackClassName,
  thumbClassName,
  labelClassName,
  descriptionClassName,
  "aria-describedby": ariaDescribedBy,
  ...rootProps
}: SwitchProps) => {
  const id = useId()
  const labelId = `${id}-label`
  const descriptionId = `${id}-description`
  const describedBy = clsx(ariaDescribedBy, description && descriptionId)

  return (
    <div className={clsx(styles.field, className)} data-size={size}>
      <label className={styles.row}>
        <BaseSwitch.Root
          className={clsx(styles.track, trackClassName)}
          // Имя поля — только подпись, пояснение читается как описание.
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={describedBy || undefined}
          {...rootProps}
        >
          <BaseSwitch.Thumb className={clsx(styles.thumb, thumbClassName)} />
        </BaseSwitch.Root>
        {label || description ? (
          <span className={styles.text}>
            {label ? (
              <span id={labelId} className={clsx(styles.label, labelClassName)}>
                {label}
                {/* Скринридеру не нужна: об обязательности сообщает поле. */}
                {rootProps.required ? (
                  <span className={styles.required} aria-hidden>
                    *
                  </span>
                ) : null}
              </span>
            ) : null}
            {description ? (
              <span id={descriptionId} className={clsx(styles.description, descriptionClassName)}>
                {description}
              </span>
            ) : null}
          </span>
        ) : null}
      </label>
    </div>
  )
}
