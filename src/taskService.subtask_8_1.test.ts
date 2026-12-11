import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('createTask duplicate-title policy (subtask-8-1)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('subtask-8-1-TC-01 permits duplicate titles when generated IDs differ', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000001')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000002')

    const firstTask = createTask('Repeated title')
    const duplicateTitleTask = createTask('Repeated title')

    expect(firstTask).toEqual({
      id: '00000000-0000-4000-8000-000000000001',
      title: 'Repeated title',
      completed: false,
    })
    expect(duplicateTitleTask).toEqual({
      id: '00000000-0000-4000-8000-000000000002',
      title: 'Repeated title',
      completed: false,
    })
    expect(duplicateTitleTask.id).not.toBe(firstTask.id)
  })

  it('subtask-8-1-TC-02 leaves previously returned tasks unchanged when a title is duplicated', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000011')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000012')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000013')

    const firstTask = createTask('Duplicated title')
    const differentTitleTask = createTask('Different title')
    const duplicateTitleTask = createTask('Duplicated title')

    expect(firstTask).toEqual({
      id: '00000000-0000-4000-8000-000000000011',
      title: 'Duplicated title',
      completed: false,
    })
    expect(differentTitleTask).toEqual({
      id: '00000000-0000-4000-8000-000000000012',
      title: 'Different title',
      completed: false,
    })
    expect(duplicateTitleTask).toEqual({
      id: '00000000-0000-4000-8000-000000000013',
      title: 'Duplicated title',
      completed: false,
    })
    expect(duplicateTitleTask).not.toBe(firstTask)
  })
})
