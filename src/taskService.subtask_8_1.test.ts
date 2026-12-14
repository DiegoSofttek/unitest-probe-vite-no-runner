import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('createTask duplicate-title policy (subtask-8-1)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('subtask-8-1-TC-01 permits duplicate titles as independent incomplete tasks', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000001')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000002')

    const title = 'Repeated title'
    const firstTask = createTask(title)
    const secondTask = createTask(title)

    expect(firstTask).toEqual({
      id: '00000000-0000-4000-8000-000000000001',
      title,
      completed: false,
    })
    expect(secondTask).toEqual({
      id: '00000000-0000-4000-8000-000000000002',
      title,
      completed: false,
    })
    expect(secondTask).not.toBe(firstTask)
    expect(secondTask.id).not.toBe(firstTask.id)
  })

  it('subtask-8-1-TC-02 generates a fresh ID for each duplicate-title creation without changing the first task', () => {
    const randomUUID = vi
      .spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000011')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000012')
    const title = 'Repeated title'

    const firstTask = createTask(title)
    const firstTaskSnapshot = { ...firstTask }
    const secondTask = createTask(title)

    expect(randomUUID).toHaveBeenCalledTimes(2)
    expect(randomUUID).toHaveBeenNthCalledWith(1)
    expect(randomUUID).toHaveBeenNthCalledWith(2)
    expect(firstTask).toEqual(firstTaskSnapshot)
    expect(secondTask).not.toBe(firstTask)
    expect(secondTask.id).not.toBe(firstTask.id)
  })
})
