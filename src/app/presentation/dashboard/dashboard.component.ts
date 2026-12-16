import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { TaskService } from '../../data/task/task.service';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

/**
 * Main dashboard screen.
 * Displays pending/completed tasks, exposes a form to create new tasks,
 * and allows switching between the two custom color palettes.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatCardModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  /** Exposed to the template for session actions (e.g., logout). */
  public authService = inject(AuthService);

  /** Exposed to the template to read tasks and call task actions. */
  public taskService = inject(TaskService);

  /** FormBuilder used to create the reactive task form. */
  private fb = inject(FormBuilder);

  /**
   * Reactive form for creating a new task.
   * Title is required with a minimum length of 3; description is optional.
   */
  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['']
  });

  /**
   * Validates the form and adds a new task through TaskService.
   * Resets the form after a successful submission.
   */
  onAddTask() {
    if (this.taskForm.valid) {
      const { title, description } = this.taskForm.value;

      this.taskService.addTask({
        title: title!,
        description: description || 'Sin descripcion'
      });

      this.taskForm.reset();
    }
  }

  /**
   * Toggles the `purple-theme` class on the root <html> element.
   * CSS Design Tokens react to this class to switch the color palette.
   */
  toggleTheme() {
    const htmlElement = document.documentElement;
    htmlElement.classList.toggle('purple-theme');
  }
}
