import type { MyWorkPageProps } from "./my-work-page.types"

export async function MyWorkPage({ params }: MyWorkPageProps) {
  const { workspaceId } = await params

  return <main>Моя работа в пространстве: {workspaceId}</main>
}
