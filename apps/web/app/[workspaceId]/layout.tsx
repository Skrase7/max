import styles from "./layout.module.scss"
import { WorkspaceNavigation } from "@/widgets/workspace-navigation"
import { SocketConnection } from "@/_app/socket/socket-connection"
import React from "react"

interface WorkspaceLayoutProps {
  children: React.ReactNode
  params: Promise<{
    workspaceId: string
  }>
}

export default async function WorkspaceLayout({
  children,
  params,
}: Readonly<WorkspaceLayoutProps>) {
  const { workspaceId } = await params

  return (
    <div className={styles.workspace} data-theme="brand">
      <SocketConnection />

      <WorkspaceNavigation workspaceId={workspaceId} />
      <div className={styles.window} data-theme="dark">
        {children}
      </div>
    </div>
  )
}
