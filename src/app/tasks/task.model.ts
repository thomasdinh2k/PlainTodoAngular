export const STORAGE_KEY = { tasks: 'plaintodo.tasks' } as const;

export const CATEGORIES = ['work', 'personal', 'study'] as const;
export const PRIORITIES = ['low', 'medium', 'high'] as const;

export type Category = (typeof CATEGORIES)[number];
export type Priority = (typeof PRIORITIES)[number];

/** A sidebar entry: one of the categories, or every task. */
export type CategoryFilter = 'all' | Category;

export interface Task {
  id: string;
  title: string;
  category: Category;
  priority: Priority;
  isCompleted: boolean;
  /** Creation time in ms since the epoch. */
  createdAt: number;
}

/** What the add-task form hands over; the store fills in the rest. */
export type NewTask = Pick<Task, 'title' | 'category' | 'priority'>;

export const TASK_KEYS: readonly (keyof Task)[] = [
  'id',
  'title',
  'category',
  'priority',
  'isCompleted',
  'createdAt',
];

export interface TaskStat {
  total: number;
  active: number;
  done: number;
  /** Active (not completed) high-priority tasks. */
  high: number;
}

export type CategoryCounts = Record<CategoryFilter, number>;
