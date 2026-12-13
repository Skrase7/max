"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getWorkspaceById,
  MOCK_WORKSPACES,
} from "../../../entities/workspace";
import { Avatar } from "../../../shared/ui/avatar";
import {
  BellIcon,
  CheckCircleIcon,
  MessageIcon,
} from "../../../shared/ui/icon";
import { Tooltip } from "../../../shared/ui/tooltip";
import styles from "./workspace-navigation.module.scss";
import type { WorkspaceNavigationProps } from "./workspace-navigation.types";
import { WorkspaceSwitcher } from "./workspace-switcher";

export function WorkspaceNavigation({
  workspaceId,
}: WorkspaceNavigationProps) {
  const pathname = usePathname();
  const currentWorkspace = getWorkspaceById(workspaceId);
  const workspaces = MOCK_WORKSPACES.some(({ value }) => value === workspaceId)
    ? MOCK_WORKSPACES
    : [currentWorkspace, ...MOCK_WORKSPACES];
  const workspaceHref = `/${workspaceId}`;
  const myWorkHref = `${workspaceHref}/my-work`;
  const notificationsHref = `${workspaceHref}/notifications`;

  const navigationItems = [
    {
      href: workspaceHref,
      label: "Общение",
      icon: <MessageIcon />,
      isActive:
        pathname !== myWorkHref && pathname !== notificationsHref,
    },
    {
      href: myWorkHref,
      label: "Моя работа",
      icon: <CheckCircleIcon />,
      isActive: pathname === myWorkHref,
    },
    {
      href: notificationsHref,
      label: "Уведомления",
      icon: <BellIcon />,
      isActive: pathname === notificationsHref,
    },
  ];

  return (
    <nav
      className={styles.navigation}
      data-theme="brand"
      aria-label="Основные разделы"
    >
      <WorkspaceSwitcher
        currentWorkspace={currentWorkspace}
        workspaces={workspaces}
      />

      <ul className={styles.list}>
        {navigationItems.map(({ href, label, icon, isActive }) => (
          <li key={href}>
            <Tooltip content={label}>
              <Link
                className={styles.link}
                data-active={isActive || undefined}
                href={href}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles.iconBox} aria-hidden="true">
                  <span className={styles.icon}>{icon}</span>
                </span>
              </Link>
            </Tooltip>
          </li>
        ))}
      </ul>

      <div className={styles.bottomActions}>
        <button
          className={styles.profileButton}
          type="button"
          aria-label="Открыть профиль"
        >
          <Avatar
            name="Пользователь"
            shape="rounded"
            variant="profile"
          />
        </button>
      </div>
    </nav>
  );
}
