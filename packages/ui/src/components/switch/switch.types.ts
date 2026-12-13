import type { Switch as BaseSwitch } from "@base-ui/react/switch"
import type { ComponentProps, ReactNode } from "react"

export type SwitchSize = "sm" | "md" | "lg"

/**
 * Остальные пропсы передаются в `Switch.Root` из Base UI: `style`, `aria-*` и
 * `data-*` попадают на дорожку, а `id`, `name`, `value` и `inputRef` — на
 * скрытый input. `required` дополнительно показывает звёздочку после `label`.
 *
 * Текст ошибки компонент не выводит, это делает форма: передайте
 * `aria-invalid` и `aria-describedby` с `id` своего сообщения.
 */
export interface SwitchProps extends Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  "children" | "className"
> {
  /**
   * Подпись справа. Без неё обязательно передайте `aria-label`, особенно если
   * задано `description`: иначе пояснение станет именем поля и скринридер
   * прочитает его дважды.
   */
  label?: ReactNode
  /** Пояснение под подписью. */
  description?: ReactNode
  /** Размер дорожки, текста и области нажатия. По умолчанию "md". */
  size?: SwitchSize
  /** Класс обёртки. */
  className?: string
  trackClassName?: string
  thumbClassName?: string
  labelClassName?: string
  descriptionClassName?: string
}
