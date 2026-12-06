import styles from "./layout.module.scss";
import { WorkspaceNavigation } from "../../src/widgets/workspace-navigation";

interface WorkspaceLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    workspaceId: string;
  }>;
}

export default async function WorkspaceLayout({
  children,
  params,
}: Readonly<WorkspaceLayoutProps>) {
  const { workspaceId } = await params;

  return (
    <div className={styles.workspace}>
      <WorkspaceNavigation workspaceId={workspaceId} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
