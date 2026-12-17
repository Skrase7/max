import styles from "./kanban-page.module.scss"
import type { Task } from "@repo/types"
import { getTasks } from "../../../../server/tasks"

export async function KanbanPage() {
  const tasks: Task[] = await getTasks()

  return (
    <div className={styles.kanbanPage}>
      {tasks.map((task) => (
        <div key={task.id}>
          <div>{task.title}</div>
          <div>{task.description}</div>
        </div>
      ))}
    </div>
  )
}
