import type { Popover as BasePopover } from "@base-ui/react/popover"
import type { ComponentProps, ReactElement, ReactNode } from "react"

export type PopoverSide = "top" | "right" | "bottom" | "left"

export type PopoverAlign = "start" | "center" | "end"

export interface PopoverProps extends Pick<
  ComponentProps<typeof BasePopover.Root>,
  "open" | "defaultOpen" | "onOpenChange" | "modal"
> {
  /**
   * Элемент, по нажатию на который открывается поповер. Должен рендерить кнопку
   * и передавать дальше пропсы и `ref` (например, `Button` или `IconButton`).
   */
  trigger: ReactElement
  children?: ReactNode
  /** Заголовок. Он же имя окна для скринридера. */
  title?: ReactNode
  /** Пояснение под заголовком. */
  description?: ReactNode
  /** Имя окна для скринридера. Обязательно, если `title` не задан. */
  "aria-label"?: string
  /** С какой стороны от кнопки открывать. Если не помещается, перевернётся. */
  side?: PopoverSide
  /** Выравнивание относительно кнопки. */
  align?: PopoverAlign
  /** Расстояние до кнопки в пикселях. */
  sideOffset?: number
  /** Стрелка в сторону кнопки. По умолчанию есть. */
  arrow?: boolean
  /**
   * Текст кнопки закрытия. Кнопка скрыта, пока не получит фокус с клавиатуры;
   * скринридеру доступна всегда. По умолчанию «Закрыть».
   */
  closeLabel?: string
  /** Класс окна. */
  className?: string
  titleClassName?: string
  descriptionClassName?: string
  arrowClassName?: string
}
