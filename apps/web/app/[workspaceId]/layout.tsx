import styles from "./layout.module.scss";

export default function WorkspaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.workspace}>{children}</div>
  );
}
