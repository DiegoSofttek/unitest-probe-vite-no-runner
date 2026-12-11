import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTask } from './taskService';
describe('createTask duplicate title policy (subtask-8-1)', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });
    it('task-8-1-duplicate-titles-allowed', () => {
        const firstId = '00000000-0000-4000-8000-000000000001';
        const secondId = '00000000-0000-4000-8000-000000000002';
        const duplicateTitle = 'Prepare release notes';
        vi.spyOn(crypto, 'randomUUID')
            .mockReturnValueOnce(firstId)
            .mockReturnValueOnce(secondId);
        const firstTask = createTask(duplicateTitle);
        const secondTask = createTask(duplicateTitle);
        expect(firstTask).toEqual({
            id: firstId,
            title: duplicateTitle,
            completed: false,
        });
        expect(secondTask).toEqual({
            id: secondId,
            title: duplicateTitle,
            completed: false,
        });
        expect(firstTask.id).not.toBe(secondTask.id);
    });
});
