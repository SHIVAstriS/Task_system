import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  @Input() currentPage = 'Dashboard';
   @Output() toggleSidebar = new EventEmitter<void>();


  constructor(private router: Router) {

    this.updatePageName();

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.updatePageName();
      });
  }

  updatePageName() {
    const url = this.router.url;
    const page = url.split('?')[0].split('/').filter(Boolean).pop() || 'dashboard';

    const pageNames: { [key: string]: string } = {
      'dashboard': 'Dashboard',
      'all-tasks': 'All Tasks',
      'my-tasks': 'My Tasks',
      'calendar': 'Calendar',
      'create-task': 'Create Task'
    };

    this.currentPage = pageNames[page] || page;
  }
}
