"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Project } from "../../../entities/project";
import { BoardIcon, ChevronIcon, PlusIcon } from "./project-list-icons";
import styles from "./workspace-sidebar.module.scss";

interface ProjectListProps {
  workspaceId: string;
  projects: readonly Project[];
}

export function ProjectList({ workspaceId, projects }: ProjectListProps) {
  const pathname = usePathname();
  const [openProjectIds, setOpenProjectIds] = useState<string[]>(
    projects[0] ? [projects[0].id] : [],
  );

  const toggleProject = (projectId: string) => {
    setOpenProjectIds((currentIds) =>
      currentIds.includes(projectId)
        ? currentIds.filter((id) => id !== projectId)
        : [...currentIds, projectId],
    );
  };

  return (
    <section className={styles.projects} aria-labelledby="projects-title">
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle} id="projects-title">
          Проекты
        </h3>
        <button
          className={styles.sectionAction}
          type="button"
          aria-label="Добавить проект"
        >
          <span aria-hidden>+</span>
        </button>
      </div>

      <ul className={styles.projectList}>
        {projects.map((project) => {
          const projectHref = `/${workspaceId}/${project.id}`;
          const boardHref = `${projectHref}/board`;
          const isOpen = openProjectIds.includes(project.id);

          return (
            <li className={styles.project} key={project.id}>
              <div className={styles.projectHeader}>
                <button
                  className={styles.projectToggle}
                  type="button"
                  aria-label={`${isOpen ? "Свернуть" : "Развернуть"} проект ${project.name}`}
                  aria-expanded={isOpen}
                  aria-controls={`project-${project.id}-navigation`}
                  onClick={() => toggleProject(project.id)}
                >
                  <span data-open={isOpen || undefined} aria-hidden>
                    <ChevronIcon />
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
                <ul
                  className={styles.projectNavigation}
                  id={`project-${project.id}-navigation`}
                >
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
        })}
      </ul>
    </section>
  );
}
