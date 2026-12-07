"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Workspace } from "../../../entities/workspace";
import { Avatar } from "../../../shared/ui/avatar";
import styles from "./workspace-navigation.module.scss";

// временное решение, потом можно будет заменить на ui элемент

interface WorkspaceSwitcherProps {
  currentWorkspace: Workspace;
  workspaces: readonly Workspace[];
}

export function WorkspaceSwitcher({
  currentWorkspace,
  workspaces,
}: WorkspaceSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!switcherRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div className={styles.workspaceSwitcher} ref={switcherRef}>
      <button
        className={styles.workspaceButton}
        type="button"
        aria-label={`Сменить рабочее пространство. Текущее: ${currentWorkspace.label}`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <Avatar
          name={currentWorkspace.label}
          shape="rounded"
          variant="workspace"
        />
      </button>

      {isOpen && (
        <div className={styles.switcherMenu} data-theme="light" role="menu">
          <ul className={styles.workspaceList}>
            {workspaces.map(({ value, label }) => {
              const isCurrent = value === currentWorkspace.value;

              return (
                <li key={value}>
                  <Link
                    className={styles.workspaceLink}
                    data-active={isCurrent || undefined}
                    href={`/${value}`}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={styles.menuFooter}>
            <button
              className={styles.createWorkspace}
              type="button"
              role="menuitem"
              onClick={() => setIsOpen(false)}
            >
              <span aria-hidden>+</span>
              Создать рабочее пространство
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
