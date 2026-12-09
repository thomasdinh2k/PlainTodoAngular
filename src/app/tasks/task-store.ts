import { computed, inject, Injectable, OnDestroy, signal } from '@angular/core';
import { MOCK_TASKS } from './mock-tasks';
import { NewTask, Task } from './task.model';
import { addTask, deleteTask, toggleTask } from './task-actions';
import { getCategoryCounts, getStat } from './task-selectors';
import { TaskStorage } from './task-storage';
import { isTaskValid } from './task-validation';


let nextStoreId = 0;

/** Single source of truth for the task list. Every change is saved to storage. */
@Injectable({ providedIn: 'root' })
export class TaskStore implements OnDestroy {
  readonly instanceId: number = ++nextStoreId;
  private readonly storage = inject(TaskStorage);
  private readonly state = signal<readonly Task[]>(this.loadInitialTasks());

  readonly tasks = this.state.asReadonly();
  readonly stat = computed(() => getStat(this.state()));
  readonly categoryCounts = computed(() => getCategoryCounts(this.state()));

  constructor() {
    console.log(`[Task Store] created #${this.instanceId}`);
    // Write the cleaned-up list back, so invalid entries don't stay in storage
    this.storage.save(this.state());
  }

  ngOnDestroy() {
    console.log(`[Task Store] destroyed #${this.instanceId}`)
  }

  add(newTask: NewTask): void {
    this.setTasks(addTask(this.state(), newTask));
  }

  toggle(id: string): void {
    this.setTasks(toggleTask(this.state(), id));
  }

  delete(id: string): void {
    this.setTasks(deleteTask(this.state(), id));
  }

  /** Fills the list with demo data, but only when it is empty. */
  loadMockIfEmpty(): void {
    if (this.state().length > 0) return;
    this.setTasks(MOCK_TASKS);
  }

  private setTasks(tasks: readonly Task[]): void {
    // Save first, so a UI error can never lose the user's change
    this.storage.save(tasks);
    this.state.set(tasks);
  }

  private loadInitialTasks(): Task[] {
    try {
      return this.storage.load().filter(isTaskValid);
    } catch (e) {
      console.error(e);
      return [];
    }
  }
}
