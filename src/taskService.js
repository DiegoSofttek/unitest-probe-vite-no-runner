/** In-memory task collection managed by this service. */
export const tasks = [];
export function createTask(title) {
    const task = { id: crypto.randomUUID(), title, completed: false };
    tasks.push(task);
    return task;
}
/** Marks a task in the supplied collection as complete and returns it. */
export function completeTask(tasks, id) {
    const task = tasks.find((candidate) => candidate.id === id);
    if (!task) {
        throw new Error(`Task with id "${id}" does not exist`);
    }
    task.completed = true;
    return task;
}
/** Toggles the completion state of the task identified by {@link id}. */
export function toggleTaskById(id) {
    const task = tasks.find((candidate) => candidate.id === id);
    if (!task) {
        throw new Error(`Task with id "${id}" does not exist`);
    }
    task.completed = !task.completed;
    return task;
}
