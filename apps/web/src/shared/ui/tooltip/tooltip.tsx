import styles from "./tooltip.module.scss";
import type { TooltipProps } from "./tooltip.types";

export function Tooltip({ children, content }: TooltipProps) {
  return (
    <span className={styles.root}>
      {children}
      <span className={styles.content} data-theme="dark" role="tooltip">
        {content}
      </span>
    </span>
  );
}
