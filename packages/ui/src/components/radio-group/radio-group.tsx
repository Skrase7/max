"use client";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import clsx from "clsx";
import { useId } from "react";
import styles from "./radio-group.module.scss";
import type { RadioGroupProps } from "./radio-group.types";

export const RadioGroup = ({
  options,
  label,
  size = "md",
  orientation = "vertical",
  className,
  groupLabelClassName,
  itemClassName,
  radioClassName,
  labelClassName,
  descriptionClassName,
  ...groupProps
}: RadioGroupProps) => {
  const id = useId();
  const groupLabelId = `${id}-label`;

  return (
    <div className={clsx(styles.field, className)} data-size={size}>
      {label ? (
        <span
          id={groupLabelId}
          className={clsx(styles.groupLabel, groupLabelClassName)}
        >
          {label}
          {/* Скринридеру не нужна: об обязательности сообщает группа. */}
          {groupProps.required ? (
            <span className={styles.required} aria-hidden>
              *
            </span>
          ) : null}
        </span>
      ) : null}
      <BaseRadioGroup
        className={styles.options}
        data-orientation={orientation}
        aria-labelledby={label ? groupLabelId : undefined}
        {...groupProps}
      >
        {options.map((option, index) => {
          // По индексу, а не по value: пробел в value сломал бы ссылку на id.
          const labelId = `${id}-${index}-label`;
          const descriptionId = `${id}-${index}-description`;

          return (
            <label
              key={option.value}
              className={clsx(styles.row, itemClassName)}
            >
              <Radio.Root
                value={option.value}
                disabled={option.disabled}
                className={clsx(styles.radio, radioClassName)}
                // Имя варианта — только подпись, пояснение читается как описание.
                aria-labelledby={labelId}
                aria-describedby={
                  option.description ? descriptionId : undefined
                }
              >
                <Radio.Indicator className={styles.dot} />
              </Radio.Root>
              <span className={styles.text}>
                <span
                  id={labelId}
                  className={clsx(styles.label, labelClassName)}
                >
                  {option.label}
                </span>
                {option.description ? (
                  <span
                    id={descriptionId}
                    className={clsx(styles.description, descriptionClassName)}
                  >
                    {option.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </BaseRadioGroup>
    </div>
  );
};
