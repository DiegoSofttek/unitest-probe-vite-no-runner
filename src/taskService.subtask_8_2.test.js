import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTask } from './taskService';
describe('createTask duplicate-title policy (subtask-8-2)', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });
    // GENERATED_TEST_CASE: subtask-8-2-01 | duplicate titles are permitted with distinct IDs
    it('subtask-8-2-01 permits two tasks with the same title and distinct IDs', () => {
        const firstId = '11111111-1111-4111-8111-111111111111';
        const secondId = '22222222-2222-4222-8222-222222222222';
        const title = 'Duplicate title';
        const randomUUID = vi
            .spyOn(crypto, 'randomUUID')
            .mockReturnValueOnce(firstId)
            .mockReturnValueOnce(secondId);
        const firstTask = createTask(title);
        const secondTask = createTask(title);
        expect(firstTask).toEqual({ id: firstId, title, completed: false });
        expect(secondTask).toEqual({ id: secondId, title, completed: false });
        expect(firstTask.id).not.toBe(secondTask.id);
        expect(randomUUID).toHaveBeenCalledTimes(2);
    });
});
