"use client";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import clsx from "clsx";
import { useId } from "react";
import { CheckIcon, MinusIcon } from "./check-icons";
import styles from "./checkbox.module.scss";
import type { CheckboxProps } from "./checkbox.types";

export const Checkbox = ({
  label,
  description,
  size = "md",
  className,
  boxClassName,
  labelClassName,
  descriptionClassName,
  "aria-describedby": ariaDescribedBy,
  ...rootProps
}: CheckboxProps) => {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;
  const describedBy = clsx(ariaDescribedBy, description && descriptionId);

  return (
    <div className={clsx(styles.field, className)} data-size={size}>
      <label className={styles.row}>
        <BaseCheckbox.Root
          className={clsx(styles.box, boxClassName)}
          // Имя поля — только подпись, пояснение читается как описание.
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={describedBy || undefined}
          {...rootProps}
        >
          <BaseCheckbox.Indicator className={styles.indicator}>
            {rootProps.indeterminate ? <MinusIcon /> : <CheckIcon />}
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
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
              <span
                id={descriptionId}
                className={clsx(styles.description, descriptionClassName)}
              >
                {description}
              </span>
            ) : null}
          </span>
        ) : null}
      </label>
    </div>
  );
};
