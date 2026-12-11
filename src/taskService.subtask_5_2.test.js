import { describe, expect, it } from 'vitest';
import { updateTitle } from './taskService';
describe('taskService title updates (subtask-5-2)', () => {
    it('subtask-5-2-01: updates a known task title and retains its id', () => {
        const task = {
            id: 'task-101',
            title: 'Prepare release notes',
            completed: false,
        };
        const updated = updateTitle([task], task.id, 'Publish release notes');
        expect(updated).toHaveLength(1);
        expect(updated[0]).toMatchObject({
            id: task.id,
            title: 'Publish release notes',
        });
    });
    it('subtask-5-2-02: preserves completion for a completed task when renaming it', () => {
        const completedTask = {
            id: 'task-102',
            title: 'Review pull request',
            completed: true,
        };
        const updated = updateTitle([completedTask], completedTask.id, 'Review merged pull request');
        expect(updated[0]).toMatchObject({
            id: completedTask.id,
            completed: true,
        });
    });
    it('subtask-5-2-03: explicitly fails when updating the title of an unknown id', () => {
        const tasks = [
            { id: 'task-103', title: 'Known task', completed: false },
        ];
        expect(() => updateTitle(tasks, 'task-unknown', 'Do not create this task')).toThrow();
    });
});
