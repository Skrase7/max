import type { ProjectChatPageProps } from "./project-chat-page.types"

export async function ProjectChatPage({ params }: ProjectChatPageProps) {
  const { workspaceId, projectId, chatId } = await params

  return (
    <main>
      Чат {chatId} проекта {projectId} в пространстве {workspaceId}
    </main>
  )
}
