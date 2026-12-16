import { WorkspaceSidebar } from "../../../src/widgets/workspace-sidebar";
import styles from "./layout.module.scss";

interface CommunicationLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    workspaceId: string;
  }>;
}

export default async function CommunicationLayout({
  children,
  params,
}: Readonly<CommunicationLayoutProps>) {
  const { workspaceId } = await params;

  return (
    <div className={styles.communication}>
      <WorkspaceSidebar workspaceId={workspaceId} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
