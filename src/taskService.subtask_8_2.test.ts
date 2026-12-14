import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('createTask duplicate-title policy (subtask-8-2)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('task-8-2-01 permits two incomplete tasks with the same title and distinct IDs', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000101')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000102')

    const title = 'Título duplicado'
    const firstTask = createTask(title)
    const secondTask = createTask(title)

    expect(firstTask.title).toBe(title)
    expect(secondTask.title).toBe(title)
    expect(firstTask.completed).toBe(false)
    expect(secondTask.completed).toBe(false)
    expect(firstTask.id).not.toBe(secondTask.id)
  })
})
