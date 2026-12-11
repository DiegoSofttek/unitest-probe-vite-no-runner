import { describe, expect, it } from 'vitest';
import * as taskService from './taskService';
function getCompletionApi() {
    const api = taskService;
    expect(api.completeTask, 'taskService must expose the task-4 completion API').toEqual(expect.any(Function));
    return api;
}
describe('task-4 completion API', () => {
    it('subtask-4-2-01 completes an existing incomplete task without changing unrelated task data', () => {
        // GENERATED_TEST_CASE: subtask-4-2-01 | Complete an existing deterministic task by ID
        const incompleteTask = {
            id: 'task-to-complete',
            title: 'Finish the report',
            completed: false,
        };
        const unrelatedTask = {
            id: 'unrelated-task',
            title: 'Keep this task unchanged',
            completed: false,
        };
        const completedTask = getCompletionApi().completeTask([incompleteTask, unrelatedTask], incompleteTask.id);
        expect(completedTask).toEqual({
            id: incompleteTask.id,
            title: incompleteTask.title,
            completed: true,
        });
        expect(unrelatedTask).toEqual({
            id: 'unrelated-task',
            title: 'Keep this task unchanged',
            completed: false,
        });
    });
    it('subtask-4-2-02 throws explicitly when the requested task ID is absent', () => {
        // GENERATED_TEST_CASE: subtask-4-2-02 | Reject an unknown task ID explicitly
        const tasks = [
            { id: 'known-task', title: 'Known task', completed: false },
        ];
        const stateBeforeRequest = structuredClone(tasks);
        expect(() => getCompletionApi().completeTask(tasks, 'unknown-task')).toThrow();
        expect(tasks).toEqual(stateBeforeRequest);
    });
});
