"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CommunicationIcon,
  MyWorkIcon,
  NotificationsIcon,
} from "./icons";
import styles from "./workspace-navigation.module.scss";

interface WorkspaceNavigationProps {
  workspaceId: string;
}

export function WorkspaceNavigation({
  workspaceId,
}: WorkspaceNavigationProps) {
  const pathname = usePathname();
  const workspaceHref = `/${workspaceId}`;
  const myWorkHref = `${workspaceHref}/my-work`;
  const notificationsHref = `${workspaceHref}/notifications`;

  const navigationItems = [
    {
      href: workspaceHref,
      label: "Общение",
      icon: <CommunicationIcon />,
      isActive:
        pathname !== myWorkHref && pathname !== notificationsHref,
    },
    {
      href: myWorkHref,
      label: "Моя работа",
      icon: <MyWorkIcon />,
      isActive: pathname === myWorkHref,
    },
    {
      href: notificationsHref,
      label: "Уведомления",
      icon: <NotificationsIcon />,
      isActive: pathname === notificationsHref,
    },
  ];

  return (
    <nav
      className={styles.navigation}
      data-theme="sidebar"
      aria-label="Основные разделы"
    >
      <ul className={styles.list}>
        {navigationItems.map(({ href, label, icon, isActive }) => (
          <li key={href}>
            <Link
              className={styles.link}
              data-active={isActive || undefined}
              href={href}
              aria-current={isActive ? "page" : undefined}
            >
              <span className={styles.iconBox} aria-hidden="true">
                <span className={styles.icon}>{icon}</span>
              </span>
              <span className={styles.label}>{label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.bottomActions}>
        <button className={styles.avatar} type="button">
          П
        </button>
      </div>
    </nav>
  );
}
