import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

type TaskServiceWithCompletion = typeof taskService & {
  tasks: Task[]
  toggleTaskById: (id: string) => Task
}

const service = taskService as TaskServiceWithCompletion

function replaceTasks(tasks: Task[]): void {
  service.tasks.splice(0, service.tasks.length, ...tasks)
}

describe('taskService completion by id (subtask-4-1)', () => {
  it('subtask-4-1-01 toggles an existing task and preserves its identity', () => {
    // GENERATED_TEST_CASE: subtask-4-1-01 | Toggle/complete an existing task identified by id
    const task: Task = { id: 'task-1', title: 'Write tests', completed: false }
    replaceTasks([task])

    service.toggleTaskById(task.id)

    expect(service.tasks).toEqual([
      { id: 'task-1', title: 'Write tests', completed: true },
    ])

    service.toggleTaskById(task.id)

    expect(service.tasks).toEqual([
      { id: 'task-1', title: 'Write tests', completed: false },
    ])
  })

  it('subtask-4-1-02 changes only the task whose id was requested', () => {
    // GENERATED_TEST_CASE: subtask-4-1-02 | Preserve non-target tasks when updating by id
    replaceTasks([
      { id: 'task-target', title: 'Target task', completed: false },
      { id: 'task-other', title: 'Already complete', completed: true },
    ])

    service.toggleTaskById('task-target')

    expect(service.tasks).toEqual([
      { id: 'task-target', title: 'Target task', completed: true },
      { id: 'task-other', title: 'Already complete', completed: true },
    ])
  })

  it('subtask-4-1-03 throws for an unknown id without changing tasks', () => {
    // GENERATED_TEST_CASE: subtask-4-1-03 | Fail explicitly for a nonexistent id
    replaceTasks([
      { id: 'task-1', title: 'Keep unchanged', completed: false },
    ])
    const before = structuredClone(service.tasks)

    expect(() => service.toggleTaskById('missing-task')).toThrow()

    expect(service.tasks).toEqual(before)
  })
})
