export type Task = { id: string; title: string; completed: boolean }

/**
 * Creates an independent task. Duplicate titles are allowed because task
 * identity is determined by its generated id, not by its title.
 */
export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}
