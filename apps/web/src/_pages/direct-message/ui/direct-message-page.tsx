import type { DirectMessagePageProps } from "./direct-message-page.types"

export async function DirectMessagePage({ params }: DirectMessagePageProps) {
  const { workspaceId, conversationId } = await params

  return (
    <main>
      Личная переписка {conversationId} в пространстве {workspaceId}
    </main>
  )
}
