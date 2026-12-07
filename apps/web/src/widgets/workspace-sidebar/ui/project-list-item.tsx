"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Project } from "../../../entities/project";
import {
  BoardIcon,
  ChevronRightIcon,
  PlusIcon,
} from "../../../shared/ui/icon";
import styles from "./workspace-sidebar.module.scss";

interface ProjectListItemProps {
  workspaceId: string;
  project: Project;
  defaultOpen?: boolean;
}

export function ProjectListItem({
  workspaceId,
  project,
  defaultOpen = false,
}: ProjectListItemProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const projectHref = `/${workspaceId}/${project.id}`;
  const boardHref = `${projectHref}/board`;
  const navigationId = `project-${project.id}-navigation`;

  return (
    <li className={styles.project}>
      <div className={styles.projectHeader}>
        <button
          className={styles.projectToggle}
          type="button"
          aria-label={`${isOpen ? "Свернуть" : "Развернуть"} проект ${project.name}`}
          aria-expanded={isOpen}
          aria-controls={navigationId}
          onClick={() => setIsOpen((currentValue) => !currentValue)}
        >
          <span data-open={isOpen || undefined} aria-hidden>
            <ChevronRightIcon />
          </span>
        </button>

        <Link
          className={styles.projectLink}
          data-active={pathname === projectHref || undefined}
          href={projectHref}
        >
          {project.name}
        </Link>

        <button
          className={`${styles.sectionAction} ${styles.addChannel}`}
          type="button"
          aria-label={`Добавить канал в проект ${project.name}`}
        >
          <span className={styles.addChannelIcon} aria-hidden>
            <PlusIcon />
          </span>
        </button>
      </div>

      {isOpen && (
        <ul className={styles.projectNavigation} id={navigationId}>
          <li>
            <Link
              className={styles.projectNavigationLink}
              data-active={pathname === boardHref || undefined}
              href={boardHref}
            >
              <span className={styles.navigationIcon} aria-hidden>
                <BoardIcon />
              </span>
              Канбан
            </Link>
          </li>

          {project.chats.map((chat) => {
            const chatHref = `${projectHref}/${chat.id}`;

            return (
              <li key={chat.id}>
                <Link
                  className={styles.projectNavigationLink}
                  data-active={pathname === chatHref || undefined}
                  href={chatHref}
                >
                  <span className={styles.navigationIcon} aria-hidden>
                    #
                  </span>
                  {chat.name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}
