import { ChannelIcon } from "@repo/ui"
import { MOCK_PROJECTS } from "@/entities/project"
import { Chat } from "@/widgets/chat"
import type { ProjectChatPageProps } from "./project-chat-page.types"
import styles from "./project-chat-page.module.scss"

export async function ProjectChatPage({ params }: ProjectChatPageProps) {
  const { projectId, chatId } = await params
  const project = MOCK_PROJECTS.find((item) => item.id === projectId)
  const channel = project?.chats.find((item) => item.id === chatId)

  return (
    <main className={styles.page} data-project-chat>
      <header className={styles.header}>
        {ChannelIcon}
        <h1>{channel?.name ?? chatId}</h1>
        <span>{project?.name ?? projectId}</span>
      </header>

      <Chat key={chatId} chatId={chatId} />
    </main>
  )
}
