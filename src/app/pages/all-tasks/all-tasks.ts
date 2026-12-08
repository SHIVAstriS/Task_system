
import { Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import {
  TaskItem,
  TaskService
} from '../../services/task';

@Component({
  selector: 'app-all-tasks',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './all-tasks.html',
  styleUrl: './all-tasks.scss'
})
export class AllTasks implements OnDestroy {

  activeTab = 'All Tasks';

  selectedStatus = 'All';
  selectedPriority = 'All';
  selectedEmployee = 'All';
  selectedDueDate = '';
  selectedStartDate = '';
  selectedSort = 'Newest';

  searchText = '';

  tasks: TaskItem[] = [];

  showDeletePopup = false;
  selectedTask: TaskItem | null = null;

  private taskSubscription: Subscription;


  constructor(
    private router: Router,
    private taskService: TaskService
  ) {

    this.taskSubscription = this.taskService.tasks$.subscribe(
      updatedTasks => {
        this.tasks = updatedTasks;
      }
    );

  }


  ngOnDestroy(): void {
    this.taskSubscription.unsubscribe();
  }


  // Dynamic employee names
  get employees(): string[] {
    return [
      ...new Set(this.tasks.map(task => task.employee))
    ];
  }


  // Navigate to Create Task page
  openCreateTask(): void {
    this.router.navigate(['/create-task']);
  }


  // Open delete confirmation
  openDeletePopup(task: TaskItem): void {
    this.selectedTask = task;
    this.showDeletePopup = true;
  }


  // Close delete confirmation
  closeDeletePopup(): void {
    this.showDeletePopup = false;
    this.selectedTask = null;
  }


  // Confirm and delete task
  confirmDelete(): void {

    if (!this.selectedTask) {
      return;
    }

    this.taskService.deleteTask(this.selectedTask.id);

    this.closeDeletePopup();
  }


  // Filter and sort tasks
  get filteredTasks(): TaskItem[] {

    const result = this.tasks.filter(task => {

      const matchesEmployee =
        this.selectedEmployee === 'All' ||
        task.employee === this.selectedEmployee;


      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        task.name.toLowerCase().includes(search) ||
        task.employee.toLowerCase().includes(search) ||
        task.id.toLowerCase().includes(search);


      const matchesStatus =
        this.selectedStatus === 'All' ||
        task.status === this.selectedStatus;


      const matchesPriority =
        this.selectedPriority === 'All' ||
        task.priority === this.selectedPriority;


      const matchesDueDate =
        !this.selectedDueDate ||
        task.dueDate === this.selectedDueDate;


      const matchesStartDate =
        !this.selectedStartDate ||
        task.startDate === this.selectedStartDate;


      const matchesTab =
        this.activeTab === 'All Tasks' ||
        task.status === this.activeTab;


      return (
        matchesEmployee &&
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesDueDate &&
        matchesStartDate &&
        matchesTab
      );

    });


    // Sorting
    return result.sort((a, b) => {

      if (this.selectedSort === 'Newest') {
        return b.createdAt.localeCompare(a.createdAt);
      }

      if (this.selectedSort === 'Oldest') {
        return a.createdAt.localeCompare(b.createdAt);
      }

      if (this.selectedSort === 'Due Date') {
        return a.dueDate.localeCompare(b.dueDate);
      }

      if (this.selectedSort === 'Priority') {

        const priorityOrder: Record<string, number> = {
          Urgent: 1,
          High: 2,
          Medium: 3,
          Low: 4
        };

        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }

      return 0;
    });

  }


  // Filter event handlers
  onStatusChange(event: Event): void {
    this.selectedStatus =
      (event.target as HTMLSelectElement).value;
  }


  onPriorityChange(event: Event): void {
    this.selectedPriority =
      (event.target as HTMLSelectElement).value;
  }


  onEmployeeChange(event: Event): void {
    this.selectedEmployee =
      (event.target as HTMLSelectElement).value;
  }


  onDueDateChange(event: Event): void {
    this.selectedDueDate =
      (event.target as HTMLInputElement).value;
  }


  onStartDateChange(event: Event): void {
    this.selectedStartDate =
      (event.target as HTMLInputElement).value;
  }


  onSortChange(event: Event): void {
    this.selectedSort =
      (event.target as HTMLSelectElement).value;
  }
  editTask(task: TaskItem): void {
  this.router.navigate(['/create-task'], {
    queryParams: { id: task.id }
  });
}
}
