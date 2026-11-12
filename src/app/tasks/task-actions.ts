import { NewTask, Task } from './task.model';
import { isNewTaskValid } from './task-validation';

// Pure functions: each takes the current list and returns a new one.

export function addTask(tasks: readonly Task[], { title, category, priority }: NewTask): Task[] {
  if (!isNewTaskValid({ title, category, priority })) {
    throw new Error('Task invalid');
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    category,
    priority,
    isCompleted: false,
    createdAt: Date.now(),
  };

  return [...tasks, task];
}

export function toggleTask(tasks: readonly Task[], taskId: string): Task[] {
  assertTaskExists(tasks, taskId);
  return tasks.map((t) => (t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t));
}

export function deleteTask(tasks: readonly Task[], taskId: string): Task[] {
  return tasks.filter((t) => t.id !== taskId);
}

function assertTaskExists(tasks: readonly Task[], taskId: string): void {
  if (!tasks.some((t) => t.id === taskId)) {
    throw new Error(`Can't find task with id "${taskId}"`);
  }
}
