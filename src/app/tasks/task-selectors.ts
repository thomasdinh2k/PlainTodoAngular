import { CATEGORIES, Category, CategoryCounts, Priority, Task, TaskStat } from './task.model';

export interface TaskFilter {
  category?: Category;
  priority?: Priority;
  isCompleted?: boolean;
}

export function filterTasks(
  tasks: readonly Task[],
  { category, priority, isCompleted }: TaskFilter = {},
): readonly Task[] {
  let filtered = tasks;

  if (category !== undefined) {
    filtered = filtered.filter((t) => t.category === category);
  }

  if (priority !== undefined) {
    filtered = filtered.filter((t) => t.priority === priority);
  }

  if (isCompleted !== undefined) {
    filtered = filtered.filter((t) => t.isCompleted === isCompleted);
  }

  return filtered;
}

export function getStat(tasks: readonly Task[]): TaskStat {
  return {
    total: tasks.length,
    active: filterTasks(tasks, { isCompleted: false }).length,
    done: filterTasks(tasks, { isCompleted: true }).length,
    // Stats do not count completed items
    high: filterTasks(tasks, { priority: 'high', isCompleted: false }).length,
  };
}

export function getCategoryCounts(tasks: readonly Task[]): CategoryCounts {
  return {
    all: tasks.length,
    ...(Object.fromEntries(
      CATEGORIES.map((c) => [c, filterTasks(tasks, { category: c }).length]),
    ) as Record<Category, number>),
  };
}

/** Newest first. */
export function sortByCreatedDesc(tasks: readonly Task[]): Task[] {
  return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
}
