import { Task } from './task.model';
import { filterTasks, getCategoryCounts, getStat, sortByCreatedDesc } from './task-selectors';

const tasks: Task[] = [
  { id: '1', title: 'a', category: 'work', priority: 'high', isCompleted: false, createdAt: 3 },
  { id: '2', title: 'b', category: 'work', priority: 'high', isCompleted: true, createdAt: 1 },
  { id: '3', title: 'c', category: 'study', priority: 'low', isCompleted: false, createdAt: 2 },
];

describe('task selectors', () => {
  it('filterTasks combines filters', () => {
    expect(filterTasks(tasks)).toHaveLength(3);
    expect(filterTasks(tasks, { category: 'work' })).toHaveLength(2);
    expect(filterTasks(tasks, { category: 'work', isCompleted: false }).map((t) => t.id)).toEqual([
      '1',
    ]);
  });

  it('getStat counts only active tasks for "high"', () => {
    expect(getStat(tasks)).toEqual({ total: 3, active: 2, done: 1, high: 1 });
  });

  it('getCategoryCounts includes "all" and every category', () => {
    expect(getCategoryCounts(tasks)).toEqual({ all: 3, work: 2, personal: 0, study: 1 });
  });

  it('sortByCreatedDesc puts newest first without mutating', () => {
    expect(sortByCreatedDesc(tasks).map((t) => t.id)).toEqual(['1', '3', '2']);
    expect(tasks.map((t) => t.id)).toEqual(['1', '2', '3']);
  });
});
