import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('Task model creation (subtask-1-1)', () => {
  it('subtask-1-1-TC-01: creates a task with its title, a non-empty generated id, and incomplete status', () => {
    const title = 'Prepare unit tests'

    const task = createTask(title)

    expect(task.title).toBe(title)
    expect(typeof task.id).toBe('string')
    expect(task.id.length).toBeGreaterThan(0)
    expect(task.completed).toBe(false)
  })

  it('subtask-1-1-TC-02: creates separate incomplete tasks that preserve their respective titles', () => {
    const firstTitle = 'Plan the work'
    const secondTitle = 'Review the pull request'

    const firstTask = createTask(firstTitle)
    const secondTask = createTask(secondTitle)

    expect(firstTask.title).toBe(firstTitle)
    expect(firstTask.completed).toBe(false)
    expect(secondTask.title).toBe(secondTitle)
    expect(secondTask.completed).toBe(false)
  })
})
