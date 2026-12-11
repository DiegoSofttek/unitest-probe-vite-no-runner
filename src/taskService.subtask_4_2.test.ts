import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

/**
 * The task-4 public contract completes a task identified by ID in the supplied
 * task state and returns the completed task.
 */
type CompletionApi = {
  completeTask(tasks: Task[], id: string): Task
}

function getCompletionApi(): CompletionApi {
  const api = taskService as Partial<CompletionApi>

  expect(api.completeTask, 'taskService must expose the task-4 completion API').toEqual(
    expect.any(Function),
  )

  return api as CompletionApi
}

describe('task-4 completion API', () => {
  it('subtask-4-2-01 completes an existing incomplete task without changing unrelated task data', () => {
    // GENERATED_TEST_CASE: subtask-4-2-01 | Complete an existing deterministic task by ID
    const incompleteTask: Task = {
      id: 'task-to-complete',
      title: 'Finish the report',
      completed: false,
    }
    const unrelatedTask: Task = {
      id: 'unrelated-task',
      title: 'Keep this task unchanged',
      completed: false,
    }

    const completedTask = getCompletionApi().completeTask(
      [incompleteTask, unrelatedTask],
      incompleteTask.id,
    )

    expect(completedTask).toEqual({
      id: incompleteTask.id,
      title: incompleteTask.title,
      completed: true,
    })
    expect(unrelatedTask).toEqual({
      id: 'unrelated-task',
      title: 'Keep this task unchanged',
      completed: false,
    })
  })

  it('subtask-4-2-02 throws explicitly when the requested task ID is absent', () => {
    // GENERATED_TEST_CASE: subtask-4-2-02 | Reject an unknown task ID explicitly
    const tasks: Task[] = [
      { id: 'known-task', title: 'Known task', completed: false },
    ]
    const stateBeforeRequest = structuredClone(tasks)

    expect(() => getCompletionApi().completeTask(tasks, 'unknown-task')).toThrow()
    expect(tasks).toEqual(stateBeforeRequest)
  })
})
