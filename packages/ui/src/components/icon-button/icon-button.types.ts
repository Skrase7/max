import type { ReactElement } from "react"
import type { ButtonProps } from "../button"

export interface IconButtonProps extends Omit<
  ButtonProps,
  "children" | "leftIcon" | "rightIcon" | "size"
> {
  size?: ButtonProps["size"] | "xs"
  icon: ReactElement
  "aria-label": string
  children?: never
}
