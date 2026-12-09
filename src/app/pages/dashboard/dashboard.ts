
import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { TaskItem, TaskService } from '../../services/task';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnDestroy {

  tasks: TaskItem[] = [];
  private taskSubscription?: Subscription;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {
    this.taskSubscription = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  // Total tasks
  get totalTasks(): number {
    return this.tasks.length;
  }

  // Status tracking
  get todoTasks(): number {
    return this.tasks.filter(task => task.status === 'To Do').length;
  }

  get inProgressTasks(): number {
    return this.tasks.filter(task => task.status === 'In Progress').length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.status === 'Completed').length;
  }

  get overdueTasks(): number {
    return this.tasks.filter(task => task.status === 'Overdue').length;
  }

  // Priority tracking
  get urgentTasks(): number {
    return this.tasks.filter(task => task.priority?.toLowerCase() === 'urgent').length;
  }

  get highTasks(): number {
    return this.tasks.filter(task => task.priority?.toLowerCase() === 'high').length;
  }

  get mediumTasks(): number {
    return this.tasks.filter(task => task.priority?.toLowerCase() === 'medium').length;
  }

  get lowTasks(): number {
    return this.tasks.filter(task => task.priority?.toLowerCase() === 'low').length;
  }

  // Completion percentage
  get completionPercentage(): number {
    if (this.totalTasks === 0) return 0;

    return Math.round((this.completedTasks / this.totalTasks) * 100);
  }

  get inProgressPercentage(): number {
    if (this.totalTasks === 0) return 0;

    return Math.round((this.inProgressTasks / this.totalTasks) * 100);
  }

  get overduePercentage(): number {
    if (this.totalTasks === 0) return 0;

    return Math.round((this.overdueTasks / this.totalTasks) * 100);
  }

  // Recent tasks
  get recentTasks(): TaskItem[] {
    return [...this.tasks]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5);
  }

  openAllTasks(): void {
    this.router.navigate(['/all-tasks']);
  }

  openCreateTask(): void {
    this.router.navigate(['/create-task']);
  }

  ngOnDestroy(): void {
    this.taskSubscription?.unsubscribe();
  }
}
