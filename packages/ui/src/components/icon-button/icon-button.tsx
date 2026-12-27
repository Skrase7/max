import styles from "./icon-button.module.scss"
import clsx from "clsx"
import type { IconButtonProps } from "./icon-button.types"
import { Button } from "../button"

export const IconButton = ({
  variant = "primary",
  size = "m",
  isLoading = false,
  icon,
  type = "button",
  className,
  disabled,
  ...props
}: IconButtonProps) => {
  return (
    <Button
      type={type}
      isLoading={isLoading}
      disabled={disabled}
      variant={variant}
      size={size === "xs" ? "s" : size}
      className={clsx(styles.iconButton, styles[size], styles[variant], className)}
      {...props}
    >
      <span aria-hidden="true" className={styles.icon}>
        {icon}
      </span>
    </Button>
  )
}
