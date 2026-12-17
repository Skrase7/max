import type { ProjectBoardPageProps } from "./project-board-page.types"

export async function ProjectBoardPage({ params }: ProjectBoardPageProps) {
  const { workspaceId, projectId } = await params

  return (
    <main>
      Канбан-доска проекта {projectId} в пространстве {workspaceId}
    </main>
  )
}
