import { describe, expect, it } from 'vitest'
import { TaskService } from './taskService'

describe('TaskService (subtask-1-2)', () => {
  it('subtask-1-2-TC-01: creates an observable incomplete task from a valid title', () => {
    // GENERATED_TEST_CASE: subtask-1-2-TC-01 | Create a task through the in-memory service using a valid title
    const service = new TaskService()

    const createdTask = service.createTask('Write unit tests')

    expect(createdTask).toMatchObject({
      title: 'Write unit tests',
      completed: false,
    })
    expect(createdTask.id).toEqual(expect.any(String))
    expect(createdTask.id).not.toBe('')
    expect(service.getTasks()).toContainEqual(createdTask)
  })

  it('subtask-1-2-TC-02: exposes a usable empty task-management API when initialized', () => {
    // GENERATED_TEST_CASE: subtask-1-2-TC-02 | Initialize a new in-memory task service
    const service = new TaskService()

    expect(service.createTask).toEqual(expect.any(Function))
    expect(service.getTasks).toEqual(expect.any(Function))
    expect(service.getTasks()).toEqual([])
  })

  it('subtask-1-2-TC-03: retains multiple tasks only within the service instance that created them', () => {
    // GENERATED_TEST_CASE: subtask-1-2-TC-03 | Create multiple tasks through one service instance and retrieve its managed tasks
    const service = new TaskService()
    const firstTask = service.createTask('Plan release')
    const secondTask = service.createTask('Publish release')

    expect(service.getTasks()).toEqual([firstTask, secondTask])
    expect(firstTask.id).not.toBe(secondTask.id)

    const separateService = new TaskService()
    expect(separateService.getTasks()).toEqual([])
  })
})
