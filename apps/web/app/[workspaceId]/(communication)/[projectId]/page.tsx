interface ProjectPageProps {
  params: Promise<{
    workspaceId: string;
    projectId: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { workspaceId, projectId } = await params;

  return (
    <main>
      Обзор проекта {projectId} в пространстве {workspaceId}
    </main>
  );
}
