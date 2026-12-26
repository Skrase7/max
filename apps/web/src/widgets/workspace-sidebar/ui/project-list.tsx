"use client"

import { Accordion, AddIcon } from "@repo/ui"
import { ProjectListItem } from "./project-list-item"
import type { ProjectListProps } from "./project-list.types"
import styles from "./workspace-sidebar.module.scss"

export function ProjectList({ workspaceId, projects }: ProjectListProps) {
  return (
    <section className={styles.projects} aria-labelledby="projects-title">
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle} id="projects-title">
          Проекты
        </h3>
        <button className={styles.sectionAction} type="button" aria-label="Добавить проект">
          {AddIcon}
        </button>
      </div>

      <Accordion.Root
        render={<ul />}
        className={styles.projectList}
        multiple
        defaultValue={projects[0] ? [projects[0].id] : []}
      >
        {projects.map((project) => (
          <ProjectListItem key={project.id} workspaceId={workspaceId} project={project} />
        ))}
      </Accordion.Root>
    </section>
  )
}
