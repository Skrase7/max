interface ProjectBoardPageProps {
  params: Promise<{
    workspaceId: string;
    projectId: string;
  }>;
}

export default async function ProjectBoardPage({
  params,
}: ProjectBoardPageProps) {
  const { workspaceId, projectId } = await params;

  return (
    <main>
      Канбан-доска проекта {projectId} в пространстве {workspaceId}
    </main>
  );
}
