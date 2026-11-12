import { CATEGORIES, Category, NewTask, PRIORITIES, Priority, Task, TASK_KEYS } from './task.model';

export function isCategory(value: unknown): value is Category {
  return (CATEGORIES as readonly unknown[]).includes(value);
}

export function isPriority(value: unknown): value is Priority {
  return (PRIORITIES as readonly unknown[]).includes(value);
}

/** Filters out invalid tasks, e.g. when the user edits localStorage by hand. */
export function isTaskValid(t: unknown): t is Task {
  // Case 1: Check valid shape
  if (t === null || typeof t !== 'object') return false;

  // Case 2: Have all valid keys
  if (!TASK_KEYS.every((k) => Object.hasOwn(t, k))) return false;

  // Case 3: Valid categories & priorities
  const { category, priority } = t as Record<string, unknown>;
  return isCategory(category) && isPriority(priority);
}

export function isNewTaskValid({ title, category, priority }: NewTask): boolean {
  if (typeof title !== 'string' || title.trim() === '') {
    console.error("Task title can't be empty");
    return false;
  }

  if (!isCategory(category) || !isPriority(priority)) {
    console.error('Invalid category or priority');
    return false;
  }

  return true;
}
