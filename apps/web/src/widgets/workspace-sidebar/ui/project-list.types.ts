import type { Project } from "../../../entities/project";

export interface ProjectListProps {
  workspaceId: string;
  projects: readonly Project[];
}
