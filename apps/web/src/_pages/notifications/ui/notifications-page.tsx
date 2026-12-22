import type { NotificationsPageProps } from "./notifications-page.types"

export async function NotificationsPage({ params }: NotificationsPageProps) {
  const { workspaceId } = await params

  return <main>Уведомления пространства: {workspaceId}</main>
}
