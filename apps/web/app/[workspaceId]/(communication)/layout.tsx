import { WorkspaceSidebar } from "@/widgets/workspace-sidebar"
import styles from "./layout.module.scss"
import React from "react"

interface CommunicationLayoutProps {
  children: React.ReactNode
  params: Promise<{
    workspaceId: string
  }>
}

export default async function CommunicationLayout({
  children,
  params,
}: Readonly<CommunicationLayoutProps>) {
  const { workspaceId } = await params

  return (
    <div className={styles.communication}>
      <WorkspaceSidebar workspaceId={workspaceId} />
      <div className={styles.content}>{children}</div>
    </div>
  )
}
