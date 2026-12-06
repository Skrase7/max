import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { ComponentProps, ReactNode } from "react";

export type CheckboxSize = "sm" | "md" | "lg";

/**
 * Остальные пропсы передаются в `Checkbox.Root` из Base UI: `style`,
 * `aria-*` и `data-*` попадают на квадратик, а `id`, `name`, `value` и
 * `inputRef` — на скрытый input. Группы чекбоксов нет, поэтому `parent` не
 * принимается. `required` дополнительно показывает звёздочку после `label`.
 *
 * Текст ошибки компонент не выводит, это делает форма: передайте
 * `aria-invalid` и `aria-describedby` с `id` своего сообщения.
 */
export interface CheckboxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  "children" | "className" | "parent"
> {
  /**
   * Подпись справа. Без неё обязательно передайте `aria-label`, особенно если
   * задано `description`: иначе пояснение станет именем поля и скринридер
   * прочитает его дважды.
   */
  label?: ReactNode;
  /** Пояснение под подписью. */
  description?: ReactNode;
  /** Размер квадратика, текста и области нажатия. По умолчанию "md". */
  size?: CheckboxSize;
  /** Класс обёртки. */
  className?: string;
  boxClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
}
