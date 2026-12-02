import type { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps, ReactNode } from "react";

export interface RadioOption {
  /** Значение варианта. `value` должны быть уникальными (используются как key). */
  value: string;
  /** Подпись справа. Без ссылок и кнопок: нажатие на строку выбирает вариант. */
  label: ReactNode;
  /** Пояснение под подписью. Тоже без ссылок и кнопок. */
  description?: ReactNode;
  disabled?: boolean;
}

export type RadioGroupSize = "sm" | "md" | "lg";

export type RadioGroupOrientation = "vertical" | "horizontal";

/**
 * Остальные пропсы передаются в `RadioGroup` из Base UI и попадают на элемент с
 * `role="radiogroup"`: `id`, `style`, `aria-*`, `data-*`. `required`
 * дополнительно показывает звёздочку после `label`. Чтобы форма проверяла
 * `required`, задайте и `name`: без него она отправится без выбранного варианта.
 *
 * Если выбором управляете вы, «ничего не выбрано» — это `value=""`. С
 * `undefined` на старте группа останется неуправляемой и не будет реагировать
 * на новые `value`.
 *
 * Текст ошибки компонент не выводит, это делает форма: передайте
 * `aria-invalid` и `aria-describedby` с `id` своего сообщения.
 */
export interface RadioGroupProps extends Omit<
  ComponentProps<typeof BaseRadioGroup<string>>,
  "children" | "className"
> {
  options: readonly RadioOption[];
  /** Заголовок группы. Без него обязательно передайте `aria-label`. */
  label?: ReactNode;
  /** Размер кружка, текста и области нажатия. По умолчанию "md". */
  size?: RadioGroupSize;
  /**
   * Расположение вариантов. В "horizontal" они переносятся на новую строку,
   * если не помещаются. По умолчанию "vertical".
   */
  orientation?: RadioGroupOrientation;
  /** Класс обёртки. */
  className?: string;
  groupLabelClassName?: string;
  /** Класс строки варианта. */
  itemClassName?: string;
  /** Класс кружка. */
  radioClassName?: string;
  /** Класс подписи варианта. */
  labelClassName?: string;
  descriptionClassName?: string;
}
