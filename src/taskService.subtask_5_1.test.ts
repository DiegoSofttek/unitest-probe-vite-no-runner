import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

type UpdateTitle = (tasks: readonly Task[], id: string, title: string) => Task[]

/**
 * The service boundary for a lookup by id is an explicit task collection.
 * `rename` remains accepted as the Spanish-facing alias named in the story.
 */
function titleUpdater(): UpdateTitle {
  const service = taskService as typeof taskService & {
    updateTitle?: UpdateTitle
    rename?: UpdateTitle
  }
  const operation = service.updateTitle ?? service.rename

  if (typeof operation !== 'function') {
    throw new Error('taskService must export updateTitle or rename')
  }

  return operation as UpdateTitle
}

describe('taskService title updates (subtask-5-1)', () => {
  it('subtask-5-1-AC-1: updates a known task title without changing its identity or completion state', () => {
    const existing: Task = {
      id: 'task-existing',
      title: 'Original title',
      completed: true,
    }
    const unrelated: Task = {
      id: 'task-unrelated',
      title: 'Keep this title',
      completed: false,
    }

    const result = titleUpdater()([existing, unrelated], existing.id, 'Renamed title')

    expect(result).toEqual([
      { id: 'task-existing', title: 'Renamed title', completed: true },
      unrelated,
    ])
    expect(result.find((task) => task.id === existing.id)).toMatchObject({
      id: existing.id,
      title: 'Renamed title',
      completed: existing.completed,
    })
  })

  it('subtask-5-1-AC-2: fails explicitly when the requested id does not exist', () => {
    const tasks: Task[] = [
      { id: 'task-known', title: 'Known task', completed: false },
    ]

    expect(() => titleUpdater()(tasks, 'task-missing', 'Should not be created')).toThrow()
  })
})
