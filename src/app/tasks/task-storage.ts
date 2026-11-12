import { Injectable } from '@angular/core';
import { STORAGE_KEY, Task } from './task.model';

/** Reads and writes the task list in localStorage. */
@Injectable({ providedIn: 'root' })
export class TaskStorage {
  /**
   * Returns whatever array is stored; entries are not validated here.
   * Throws when the stored JSON can't be parsed.
   */
  load(): unknown[] {
    const raw = localStorage.getItem(STORAGE_KEY.tasks);

    try {
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      throw new Error('Error while getting tasks from storage', { cause: e });
    }
  }

  save(tasks: readonly Task[]): void {
    try {
      localStorage.setItem(STORAGE_KEY.tasks, JSON.stringify(tasks ?? []));
    } catch (e) {
      console.error('Error while writing to storage', e);
    }
  }
}
