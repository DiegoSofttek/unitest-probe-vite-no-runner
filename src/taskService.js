/**
 * Creates an independent task. Duplicate titles are allowed because task
 * identity is determined by its generated id, not by its title.
 */
export function createTask(title) {
    return { id: crypto.randomUUID(), title, completed: false };
}
