"use client"

import { Dialog } from "@base-ui/react/dialog"
import clsx from "clsx"

import styles from "./modal.module.scss"
import type { ModalProps } from "./modal.types"

export function Modal({
  trigger,
  title,
  description,
  children,
  className,
  backdropClassName,
  open,
  onOpenChange,
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger render={trigger} />
      <Dialog.Portal>
        <Dialog.Backdrop className={clsx(styles.backdrop, backdropClassName)} />
        <Dialog.Viewport className={styles.viewport}>
          <Dialog.Popup className={clsx(styles.popup, className)}>
            <div className={styles.header}>
              <Dialog.Title className={styles.title}>{title}</Dialog.Title>
              <Dialog.Close className={styles.close} aria-label="Закрыть окно">
                <span aria-hidden="true">×</span>
              </Dialog.Close>
            </div>
            {description && (
              <Dialog.Description className={styles.description}>{description}</Dialog.Description>
            )}
            <div className={styles.content}>{children}</div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
