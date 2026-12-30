import type { ProjectChatPageProps } from "./project-chat-page.types"
import { Chat } from "@/widgets/chat"

export async function ProjectChatPage({ params }: ProjectChatPageProps) {
  const { workspaceId, projectId, chatId } = await params

  return (
    <main>
      Чат {chatId} проекта {projectId} в пространстве {workspaceId}
      <Chat key={chatId} chatId={chatId} />
    </main>
  )
}
