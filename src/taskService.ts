export type Task = { id: string; title: string; completed: boolean }
export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}

export class TaskService {
  private readonly tasks: Task[] = []

  createTask(title: string): Task {
    const task = createTask(title)
    this.tasks.push(task)
    return task
  }

  getTasks(): Task[] {
    return this.tasks
  }
}
