import type { Project } from "../../../entities/project";
import { ProjectListItem } from "./project-list-item";
import styles from "./workspace-sidebar.module.scss";

interface ProjectListProps {
  workspaceId: string;
  projects: readonly Project[];
}

export function ProjectList({ workspaceId, projects }: ProjectListProps) {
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
        {projects.map((project, index) => (
          <ProjectListItem
            key={project.id}
            workspaceId={workspaceId}
            project={project}
            defaultOpen={index === 0}
          />
        ))}
      </ul>
    </section>
  );
}
