/**
 * Core task entity used across the application.
 * Represents a single task owned by the user.
 */
export interface Task {
  /** Unique identifier generated on the client (UUID). */
  id: string;

  /** Short title displayed in the task list. */
  title: string;

  /** Optional details shown below the title. */
  description: string;

  /** Indicates whether the task is completed. Drives pending/completed columns. */
  completed: boolean;

  /** Timestamp used for ordering and future audit features. */
  createdAt: Date;
}

/**
 * Payload required to create a new task.
 * Excludes server-generated fields (id, completed, createdAt) to keep
 * the contract minimal and avoid trusting client-side values.
 */
export interface CreateTaskDto {
  title: string;
  description: string;
}
