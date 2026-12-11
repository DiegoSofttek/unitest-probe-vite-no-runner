import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

type RenameTask = (task: Task, title: string) => Task

function getRenameTask(): RenameTask {
  const renameTask = (taskService as typeof taskService & {
    renameTask?: RenameTask
  }).renameTask

  expect(renameTask).toBeTypeOf('function')

  if (typeof renameTask !== 'function') {
    throw new Error('taskService must expose renameTask')
  }

  return renameTask
}

describe('taskService title validation (subtask-7-1)', () => {
  it('GENERATED_TEST_CASE: subtask-7-1-create-empty-title | rejects an empty title synchronously', () => {
    expect(() => taskService.createTask('')).toThrow()
  })

  it('GENERATED_TEST_CASE: subtask-7-1-rename-empty-title | rejects an empty title without changing the task', () => {
    const task: Task = {
      id: 'task-1',
      title: 'Original title',
      completed: true,
    }
    const before = { ...task }
    const renameTask = getRenameTask()

    expect(() => renameTask(task, '')).toThrow()
    expect(task).toEqual(before)
  })
})
