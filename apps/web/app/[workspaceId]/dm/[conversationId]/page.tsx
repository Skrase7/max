interface DirectMessagePageProps {
  params: Promise<{
    workspaceId: string;
    conversationId: string;
  }>;
}

export default async function DirectMessagePage({
  params,
}: DirectMessagePageProps) {
  const { workspaceId, conversationId } = await params;

  return (
    <main>
      Личная переписка {conversationId} в пространстве {workspaceId}
    </main>
  );
}
