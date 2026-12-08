
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface TaskItem {
  id: string;
  name: string;
  employee: string;
  project: string;
  priority: string;
  status: string;
  startDate: string;
  dueDate: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly storageKey = 'task-management-tasks';

  private defaultTasks: TaskItem[] = [
    {
      id: 'TASK-001',
      name: 'Design Login Page',
      employee: 'Shivastri',
      project: 'Task Management System',
      priority: 'High',
      status: 'In Progress',
      startDate: '2026-12-01',
      dueDate: '2026-12-08',
      createdAt: '2026-12-03'
    },
    {
      id: 'TASK-002',
      name: 'Develop Dashboard UI',
      employee: 'Rahul',
      project: 'Task Management System',
      priority: 'Medium',
      status: 'Completed',
      startDate: '2026-12-02',
      dueDate: '2026-12-10',
      createdAt: '2026-12-04'
    },
    {
      id: 'TASK-003',
      name: 'Fix API Integration',
      employee: 'Priya',
      project: 'Cortus AI',
      priority: 'Urgent',
      status: 'Overdue',
      startDate: '2026-12-06',
      dueDate: '2026-12-12',
      createdAt: '2026-12-05'
    },
    {
      id: 'TASK-004',
      name: 'Create Employee Module',
      employee: 'Arun',
      project: 'Task Management System',
      priority: 'Low',
      status: 'Todo',
      startDate: '2026-12-08',
      dueDate: '2026-12-15',
      createdAt: '2026-12-06'
    }
  ];

  private tasks: TaskItem[] = this.loadTasks();

  private tasksSubject = new BehaviorSubject<TaskItem[]>(this.tasks);

  tasks$ = this.tasksSubject.asObservable();


  // Load saved tasks from localStorage
  private loadTasks(): TaskItem[] {
    const savedTasks = localStorage.getItem(this.storageKey);

    if (savedTasks) {
      try {
        return JSON.parse(savedTasks) as TaskItem[];
      } catch {
        localStorage.removeItem(this.storageKey);
      }
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.defaultTasks)
    );

    return [...this.defaultTasks];
  }


  // Save tasks to localStorage and update subscribers
  private updateTasks(tasks: TaskItem[]): void {
    this.tasks = tasks;

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.tasks)
    );

    this.tasksSubject.next([...this.tasks]);
  }


  // Get all tasks
  getTasks(): TaskItem[] {
    return [...this.tasks];
  }


  // Add a new task
  addTask(newTask: Omit<TaskItem, 'id' | 'createdAt'>): void {

    const task: TaskItem = {
      ...newTask,
      id: `TASK-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    this.updateTasks([...this.tasks, task]);
  }
   
   
  // Delete a task
  deleteTask(taskId: string): void {

    const updatedTasks = this.tasks.filter(
      task => task.id !== taskId
    );

    this.updateTasks(updatedTasks);
  }

updateTask(updatedTask: TaskItem): void {
  const updatedTasks = this.tasks.map(task =>
    task.id === updatedTask.id ? updatedTask : task
  );

  this.updateTasks(updatedTasks);
}
getTaskById(taskId: string): TaskItem | undefined {
  return this.tasks.find(task => task.id === taskId);
}
}
