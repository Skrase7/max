interface ProjectChatPageProps {
  params: Promise<{
    workspaceId: string;
    projectId: string;
    chatId: string;
  }>;
}

export default async function ProjectChatPage({
  params,
}: ProjectChatPageProps) {
  const { workspaceId, projectId, chatId } = await params;

  return (
    <main>
      Чат {chatId} проекта {projectId} в пространстве {workspaceId}
    </main>
  );
}
