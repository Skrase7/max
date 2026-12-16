interface NotificationsPageProps {
  params: Promise<{
    workspaceId: string;
  }>;
}

export default async function NotificationsPage({
  params,
}: NotificationsPageProps) {
  const { workspaceId } = await params;

  return <main>Уведомления пространства: {workspaceId}</main>;
}
