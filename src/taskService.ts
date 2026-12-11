export type Task = { id: string; title: string; completed: boolean }

function assertValidTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be empty or whitespace only')
  }
}

export function createTask(title: string): Task {
  assertValidTitle(title)

  return { id: crypto.randomUUID(), title, completed: false }
}

export function renameTask(task: Task, title: string): Task {
  assertValidTitle(title)

  task.title = title
  return task
}
