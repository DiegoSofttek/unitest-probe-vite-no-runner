import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('Task model creation (subtask-1-3)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('task-1-subtask-1-3-01: creates a task with the supplied UUID, title, and incomplete default state', () => {
    const uuid = '00000000-0000-4000-8000-000000000001'
    vi.spyOn(globalThis.crypto, 'randomUUID').mockReturnValue(uuid)

    const task = createTask('Write domain tests')

    expect(task).toEqual({
      id: uuid,
      title: 'Write domain tests',
      completed: false,
    })
    expect(Object.keys(task).sort()).toEqual(['completed', 'id', 'title'])
  })

  it('task-1-subtask-1-3-02: creates distinct titled tasks as incomplete and generates an ID for each one', () => {
    const randomUUID = vi
      .spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000002')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000003')

    const firstTask = createTask('Plan sprint')
    const secondTask = createTask('Review pull request')

    expect(firstTask.title).toBe('Plan sprint')
    expect(firstTask.completed).toBe(false)
    expect(secondTask.title).toBe('Review pull request')
    expect(secondTask.completed).toBe(false)
    expect(randomUUID).toHaveBeenCalledTimes(2)
  })
})
