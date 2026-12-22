export interface ProjectChatPageProps {
  params: Promise<{
    workspaceId: string
    projectId: string
    chatId: string
  }>
}
