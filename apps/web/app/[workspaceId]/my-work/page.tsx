interface MyWorkPageProps {
  params: Promise<{
    workspaceId: string;
  }>;
}

export default async function MyWorkPage({ params }: MyWorkPageProps) {
  const { workspaceId } = await params;

  return <main>Моя работа в пространстве: {workspaceId}</main>;
}
