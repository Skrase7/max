import type { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps, ReactNode } from "react";

export type InputSize = "sm" | "md" | "lg";

/**
 * Остальные пропсы передаются в `<input>` (Base UI `Input`): `type`, `name`,
 * `value`, `defaultValue`, `onValueChange`, `placeholder`, `disabled`,
 * `readOnly`, `autoComplete`, `aria-*` и т.д. `required` дополнительно
 * показывает звёздочку после `label`.
 *
 * Для работы с полем как с обычным React-инпутом используйте `value` и
 * `onChange` (или `onValueChange`), для неуправляемого — `defaultValue`.
 */
export interface InputProps extends Omit<
  ComponentProps<typeof BaseInput>,
  "className" | "size" | "children"
> {
  /** Видимая подпись над полем. */
  label?: ReactNode;
  /** Пояснение под полем. Когда есть `error`, вместо него показывается ошибка. */
  description?: ReactNode;
  /**
   * Текст ошибки. Делает поле невалидным (`aria-invalid`), красит рамку и
   * выводится под полем.
   */
  error?: ReactNode;
  /**
   * Размер поля, текста и области нажатия. По умолчанию "md". `sm` (36px, шрифт
   * 14px) подходит для плотных десктопных форм: на телефоне он ниже 44px для
   * касания, а iOS увеличивает масштаб при фокусе на шрифте меньше 16px.
   */
  size?: InputSize;
  /**
   * Содержимое слева внутри рамки, например иконка поиска. Для декоративных
   * иконок добавьте `aria-hidden`. Если внутри кнопка, у неё должно быть имя.
   */
  startAdornment?: ReactNode;
  /**
   * Содержимое справа внутри рамки, например кнопка очистки. Размер кнопки
   * компонент не задаёт: для касания делайте область нажатия от 44px.
   */
  endAdornment?: ReactNode;
  /**
   * Для `type="password"` справа автоматически появляется кнопка-глазок
   * (когда в поле есть текст), которая показывает и скрывает пароль. Это имя кнопки, когда пароль скрыт.
   * По умолчанию "Показать пароль".
   */
  showPasswordLabel?: string;
  /** Имя кнопки-глазка, когда пароль виден. По умолчанию "Скрыть пароль". */
  hidePasswordLabel?: string;
  /**
   * Класс обёртки (подпись, поле, пояснение и ошибка). Сюда удобно передавать
   * ширину и отступы.
   */
  className?: string;
  /** Класс рамки поля (контейнер вокруг `<input>` и вставок). */
  controlClassName?: string;
  /** Класс самого `<input>`. */
  inputClassName?: string;
  labelClassName?: string;
}
