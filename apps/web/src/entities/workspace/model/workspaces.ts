export interface Workspace {
  value: string;
  label: string;
}

export const MOCK_WORKSPACES: readonly Workspace[] = [
  { value: "workspace-1", label: "Пространство 1" },
  { value: "workspace-2", label: "Пространство 2" },
  { value: "workspace-3", label: "Пространство 3" },
];

export function getWorkspaceById(workspaceId: string): Workspace {
  return (
    MOCK_WORKSPACES.find(({ value }) => value === workspaceId) ?? {
      value: workspaceId,
      label: workspaceId,
    }
  );
}
