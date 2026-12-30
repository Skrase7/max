export interface ProjectChat {
  id: string
  name: string
}

export interface Project {
  id: string
  name: string
  chats: readonly ProjectChat[]
}

export const MOCK_PROJECTS: readonly Project[] = [
  {
    id: "project-1",
    name: "Проект 1",
    chats: [
      { id: "project-1-general", name: "общий" },
      { id: "frontend", name: "frontend" },
      { id: "backend", name: "backend" },
    ],
  },
  {
    id: "project-2",
    name: "Проект 2",
    chats: [
      { id: "project-2-general", name: "общий" },
      { id: "design", name: "дизайн" },
    ],
  },
]
