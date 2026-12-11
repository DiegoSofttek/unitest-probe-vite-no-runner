export type Task = { id: string; title: string; completed: boolean }

export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}

/**
 * Returns a completed copy of the task identified by {@link id}.
 *
 * The supplied task collection is not mutated. An unknown ID is a caller
 * error, so it is reported explicitly rather than returning an ambiguous value.
 */
export function completeTask(tasks: Task[], id: string): Task {
  const task = tasks.find((candidate) => candidate.id === id)

  if (!task) {
    throw new Error(`Task with id "${id}" was not found`)
  }

  return { ...task, completed: true }
}
