
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskItem, TaskService } from '../../services/task';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-task.html',
  styleUrl: './create-task.scss'
})
export class CreateTask {

  taskTitle = '';
  employee = '';
  project = '';

  priority = 'Medium';
  status = 'Todo';

  startDate = '';
  dueDate = '';

  dateError = '';

  editTaskId: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private taskService: TaskService
  ) {
    this.editTaskId = this.route.snapshot.queryParamMap.get('id');

    if (this.editTaskId) {
      this.loadTaskForEditing(this.editTaskId);
    }
  }

  // Load existing task details
  loadTaskForEditing(taskId: string): void {

    const task = this.taskService.getTaskById(taskId);

    if (!task) {
      this.router.navigate(['/all-tasks']);
      return;
    }

    this.taskTitle = task.name;
    this.employee = task.employee;
    this.project = task.project;
    this.priority = task.priority;
    this.status = task.status;
    this.startDate = task.startDate;
    this.dueDate = task.dueDate;
  }

  // Validate start and due dates
  validateDates(): void {

    this.dateError = '';

    if (
      this.startDate &&
      this.dueDate &&
      this.dueDate < this.startDate
    ) {
      this.dateError = 'Due date cannot be earlier than start date.';
    }
  }

  // Save or update task
  saveTask(form: NgForm): void {

    this.validateDates();

    if (form.invalid || this.dateError) {
      form.control.markAllAsTouched();
      return;
    }

    if (this.editTaskId) {

      const updatedTask: TaskItem = {
        id: this.editTaskId,
        name: this.taskTitle.trim(),
        employee: this.employee.trim(),
        project: this.project.trim(),
        priority: this.priority,
        status: this.status,
        startDate: this.startDate,
        dueDate: this.dueDate,
        createdAt:
          this.taskService.getTaskById(this.editTaskId)?.createdAt
          ?? new Date().toISOString().slice(0, 10)
      };

      this.taskService.updateTask(updatedTask);

    } else {

      this.taskService.addTask({
        name: this.taskTitle.trim(),
        employee: this.employee.trim(),
        project: this.project.trim(),
        priority: this.priority,
        status: this.status,
        startDate: this.startDate,
        dueDate: this.dueDate
      });

    }

    this.router.navigate(['/all-tasks']);
  }

  cancelTask(): void {
    this.router.navigate(['/all-tasks']);
  }

}
