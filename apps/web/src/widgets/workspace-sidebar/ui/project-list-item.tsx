"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Accordion, AddIcon, BoardIcon, ChannelIcon, ChevronRightIcon } from "@repo/ui"
import type { ProjectListItemProps } from "./project-list-item.types"
import styles from "./workspace-sidebar.module.scss"

export function ProjectListItem({ workspaceId, project }: ProjectListItemProps) {
  const pathname = usePathname()
  const projectHref = `/${workspaceId}/${project.id}`
  const boardHref = `${projectHref}/board`

  return (
    <Accordion.Item render={<li />} className={styles.project} value={project.id}>
      <div className={styles.projectHeader}>
        <Accordion.Header render={<h4 />} className={styles.projectHeading}>
          <Accordion.Trigger
            className={styles.projectToggle}
            aria-label={`Разделы проекта ${project.name}`}
          >
            <span aria-hidden>{ChevronRightIcon}</span>
          </Accordion.Trigger>
        </Accordion.Header>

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
            {AddIcon}
          </span>
        </button>
      </div>

      <Accordion.Panel>
        <ul className={styles.projectNavigation}>
          <li>
            <Link
              className={styles.projectNavigationLink}
              data-active={pathname === boardHref || undefined}
              href={boardHref}
            >
              <span className={styles.navigationIcon} aria-hidden>
                {BoardIcon}
              </span>
              Канбан
            </Link>
          </li>

          {project.chats.map((chat) => {
            const chatHref = `${projectHref}/${chat.id}`

            return (
              <li key={chat.id}>
                <Link
                  className={styles.projectNavigationLink}
                  data-active={pathname === chatHref || undefined}
                  href={chatHref}
                >
                  <span className={styles.navigationIcon} aria-hidden>
                    {ChannelIcon}
                  </span>
                  {chat.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </Accordion.Panel>
    </Accordion.Item>
  )
}
