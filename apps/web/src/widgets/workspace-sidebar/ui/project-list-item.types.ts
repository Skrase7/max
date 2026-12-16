import type { Project } from "../../../entities/project";

export interface ProjectListItemProps {
  workspaceId: string;
  project: Project;
  defaultOpen?: boolean;
}
