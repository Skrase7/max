import type { WorkspacePageProps } from "./workspace-page.types"

export async function WorkspacePage({ params }: WorkspacePageProps) {
  const { workspaceId } = await params

  return <main>Общение в пространстве: {workspaceId}</main>
}
