export type Task = { id: string; title: string; completed: boolean }
export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}
