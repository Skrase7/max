"use client"

import { AddIcon, Button, Popover } from "@repo/ui"
import Link from "next/link"
import { useState } from "react"
import { Avatar } from "../../../shared/ui/avatar"
import styles from "./workspace-navigation.module.scss"
import type { WorkspaceSwitcherProps } from "./workspace-switcher.types"

export function WorkspaceSwitcher({ currentWorkspace, workspaces }: WorkspaceSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover
      open={isOpen}
      onOpenChange={setIsOpen}
      side="right"
      align="start"
      arrow={false}
      aria-label="Рабочие пространства"
      className={styles.switcherMenu}
      trigger={
        <button
          className={styles.workspaceButton}
          type="button"
          aria-label={`Сменить рабочее пространство. Текущее: ${currentWorkspace.label}`}
        >
          <Avatar name={currentWorkspace.label} shape="rounded" variant="workspace" />
        </button>
      }
    >
      <ul className={styles.workspaceList}>
        {workspaces.map(({ value, label }) => {
          const isCurrent = value === currentWorkspace.value

          return (
            <li key={value}>
              <Link
                className={styles.workspaceLink}
                data-active={isCurrent || undefined}
                href={`/${value}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>

      <div className={styles.menuFooter}>
        <Button
          className={styles.createWorkspace}
          variant="ghost"
          size="s"
          fullWidth
          leftIcon={AddIcon}
          onClick={() => setIsOpen(false)}
        >
          Создать рабочее пространство
        </Button>
      </div>
    </Popover>
  )
}
