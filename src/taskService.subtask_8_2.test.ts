import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('createTask duplicate-title policy (subtask-8-2)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('task-8-2-create-duplicate-title', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000081')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000082')

    const firstTask = createTask('Shared duplicate title')
    const secondTask = createTask('Shared duplicate title')

    expect(firstTask).toEqual({
      id: '00000000-0000-4000-8000-000000000081',
      title: 'Shared duplicate title',
      completed: false,
    })
    expect(secondTask).toEqual({
      id: '00000000-0000-4000-8000-000000000082',
      title: 'Shared duplicate title',
      completed: false,
    })
    expect(secondTask.id).not.toBe(firstTask.id)
  })

  it('task-8-2-create-duplicate-title-independent-results', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000091')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000092')

    const firstTask = createTask('No reuse duplicate title')
    const firstTaskSnapshot = { ...firstTask }
    const secondTask = createTask('No reuse duplicate title')

    expect(secondTask).not.toBe(firstTask)
    expect(secondTask).toEqual({
      id: '00000000-0000-4000-8000-000000000092',
      title: 'No reuse duplicate title',
      completed: false,
    })
    expect(firstTask).toEqual(firstTaskSnapshot)
    expect(secondTask.id).not.toBe(firstTask.id)
  })
})
