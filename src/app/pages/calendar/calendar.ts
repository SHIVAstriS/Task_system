import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { TaskService } from '../../services/task';
interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  tasks: any[];
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss'
})
export class Calendar implements OnInit, OnDestroy {

  currentDate = new Date();
  selectedDate = new Date();

  calendarDays: CalendarDay[] = [];

  tasks: any[] = [];

  upcomingTasks: any[] = [];
  overdueTasks: any[] = [];

  weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  private subscription!: Subscription;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscription = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
      this.generateCalendar();
      this.getUpcomingTasks();
      this.getOverdueTasks();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  get monthLabel(): string {
    return this.currentDate.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  }

  // Generate calendar dates
  generateCalendar(): void {

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Monday as first day of week
    const startOffset = (firstDay.getDay() + 6) % 7;

    const totalDays = Math.ceil(
      (startOffset + lastDay.getDate()) / 7
    ) * 7;

    this.calendarDays = [];

    for (let i = 0; i < totalDays; i++) {

      const date = new Date(year, month, i - startOffset + 1);

      const dayTasks = this.tasks.filter(task => {
        if (!task.dueDate) return false;

        return this.formatDate(this.parseDate(task.dueDate)) ===
          this.formatDate(date);
      });

      this.calendarDays.push({
        date,
        day: date.getDate(),
        isCurrentMonth: date.getMonth() === month,
        isToday: this.formatDate(date) === this.formatDate(new Date()),
        tasks: dayTasks
      });
    }
  }

  // Previous month
  previousMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );

    this.generateCalendar();
  }

  // Next month
  nextMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );

    this.generateCalendar();
  }

  // Go to current month
  goToToday(): void {
    this.currentDate = new Date();
    this.generateCalendar();
  }

  // Upcoming deadlines: next 7 days
  getUpcomingTasks(): void {

    const today = this.startOfDay(new Date());

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    this.upcomingTasks = this.tasks
      .filter(task => {
        if (!task.dueDate || this.isCompleted(task)) return false;

        const due = this.startOfDay(this.parseDate(task.dueDate));

        return due >= today && due <= nextWeek;
      })
      .sort((a, b) =>
        this.parseDate(a.dueDate).getTime() -
        this.parseDate(b.dueDate).getTime()
      );
  }

  // Overdue deadlines
  getOverdueTasks(): void {

    const today = this.startOfDay(new Date());

    this.overdueTasks = this.tasks.filter(task => {

      if (!task.dueDate || this.isCompleted(task)) return false;

      const due = this.startOfDay(this.parseDate(task.dueDate));

      return due < today;
    });
  }

  // Date formatting
  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  parseDate(value: string): Date {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [year, month, day] = value.split('-').map(Number);
      return new Date(year, month - 1, day);
    }

    return new Date(value);
  }

  startOfDay(date: Date): Date {
    return new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
  }

  isCompleted(task: any): boolean {
    return String(task.status).toLowerCase() === 'completed';
  }

  // Priority styling
  getPriorityClass(priority: string): string {
    return (priority || 'medium').toLowerCase();
  }

  // Display task date
  getTaskDate(date: string): string {
    const parsed = this.parseDate(date);

    return parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit'
    }).toUpperCase();
  }

  // Navigate to Create Task
  createTask(): void {
    this.router.navigate(['/create-task']);
  }

}
