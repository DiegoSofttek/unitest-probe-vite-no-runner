export type Task = { id: string; title: string; completed: boolean }

/**
 * Creates an independent task.
 *
 * Duplicate titles are allowed: every call creates a new task identified by a
 * freshly generated ID, even when another task already has the same title.
 */
export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}
