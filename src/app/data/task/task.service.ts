import { Injectable, signal, computed } from '@angular/core';
import { Task, CreateTaskDto } from '../../core/models/task.model';

/**
 * Manages the task list state using Angular Signals.
 * Acts as the single source of truth for tasks in the application.
 */
@Injectable({
  providedIn: 'root'
})
export class TaskService {
  /**
   * Private writable signal with initial mock tasks.
   * Kept private to enforce updates only through service methods.
   */
  private tasksState = signal<Task[]>([
    { id: '1', title: 'Test note', description: 'Hi, I’m Ana.', completed: false, createdAt: new Date() },
    { id: '2', title: 'Angular', description: 'Update to version 22', completed: true, createdAt: new Date() }
  ]);

  /** Public readonly signal exposed to components. */
  public tasks = this.tasksState.asReadonly();

  /**
   * Derived signal that counts pending tasks.
   * Recalculates automatically whenever tasksState changes.
   */
  public pendingTasksCount = computed(() =>
    this.tasksState().filter(task => !task.completed).length
  );

  /** Adds a new task using an immutable update. */
  addTask(taskDto: CreateTaskDto): void {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: taskDto.title,
      description: taskDto.description,
      completed: false,
      createdAt: new Date()
    };

    this.tasksState.update(currentTasks => [...currentTasks, newTask]);
  }

  /** Toggles the completed status of a task by id. */
  toggleTask(id: string): void {
    this.tasksState.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  /** Removes a task by id using an immutable filter. */
  deleteTask(id: string): void {
    this.tasksState.update(tasks => tasks.filter(task => task.id !== id));
  }
}

