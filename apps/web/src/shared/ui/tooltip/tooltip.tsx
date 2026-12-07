import type { ReactNode } from "react";
import styles from "./tooltip.module.scss";

interface TooltipProps {
  children: ReactNode;
  content: ReactNode;
}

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
