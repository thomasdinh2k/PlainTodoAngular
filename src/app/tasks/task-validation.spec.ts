import { isTaskValid } from './task-validation';

const valid = {
  id: 'x',
  title: 'ok',
  category: 'study',
  priority: 'low',
  isCompleted: false,
  createdAt: 0,
};

describe('isTaskValid', () => {
  it('accepts a complete task', () => {
    expect(isTaskValid(valid)).toBe(true);
  });

  it.each([null, 'task', 42, undefined])('rejects non-objects (%s)', (value) => {
    expect(isTaskValid(value)).toBe(false);
  });

  it('rejects a task with a missing key', () => {
    const { createdAt, ...missing } = valid;
    expect(isTaskValid(missing)).toBe(false);
  });

  it('rejects unknown category or priority', () => {
    expect(isTaskValid({ ...valid, category: 'chores' })).toBe(false);
    expect(isTaskValid({ ...valid, priority: 'urgent' })).toBe(false);
  });
});
