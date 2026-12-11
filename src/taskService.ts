export type Task = { id: string; title: string; completed: boolean }
export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}

/**
 * Returns a new collection with the title of the identified task updated.
 * The task identity and completion state are retained.
 *
 * @throws Error when no task with the supplied id exists.
 */
export function updateTitle(
  tasks: readonly Task[],
  id: string,
  title: string,
): Task[] {
  if (!tasks.some((task) => task.id === id)) {
    throw new Error(`Task with id "${id}" was not found`)
  }

  return tasks.map((task) =>
    task.id === id ? { ...task, title } : task,
  )
}
