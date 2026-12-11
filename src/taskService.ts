export type Task = { id: string; title: string; completed: boolean }

/**
 * Creates an independent task. Duplicate titles are permitted; each task is
 * distinguished by its generated ID.
 */
export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}
