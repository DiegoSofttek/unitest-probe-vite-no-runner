export function createTask(title) {
    return { id: crypto.randomUUID(), title, completed: false };
}
/**
 * Returns a new collection with the title of the identified task updated.
 * The task identity and completion state are retained.
 *
 * @throws Error when no task with the supplied id exists.
 */
export function updateTitle(tasks, id, title) {
    if (!tasks.some((task) => task.id === id)) {
        throw new Error(`Task with id "${id}" was not found`);
    }
    return tasks.map((task) => task.id === id ? { ...task, title } : task);
}
