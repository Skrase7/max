import { MOCK_CONVERSATIONS } from "../../../entities/direct-message"
import { MOCK_PROJECTS } from "../../../entities/project"
import { getWorkspaceById } from "../../../entities/workspace"
import { IconButton, SettingsIcon } from "@repo/ui"
import { DirectMessageList } from "./direct-message-list"
import { ProjectList } from "./project-list"
import styles from "./workspace-sidebar.module.scss"
import type { WorkspaceSidebarProps } from "./workspace-sidebar.types"

export function WorkspaceSidebar({ workspaceId }: WorkspaceSidebarProps) {
  const workspace = getWorkspaceById(workspaceId)

  return (
    <aside className={styles.sidebar} data-theme="sidebar">
      <div className={styles.workspaceHeader}>
        <h2 className={styles.title}>{workspace.label}</h2>
        <IconButton
          variant="ghost"
          size="xs"
          icon={SettingsIcon}
          aria-label="Настройки рабочего пространства"
        />
      </div>
      <ProjectList workspaceId={workspaceId} projects={MOCK_PROJECTS} />
      <DirectMessageList workspaceId={workspaceId} conversations={MOCK_CONVERSATIONS} />
    </aside>
  )
}
