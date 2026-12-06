
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {

  activeItem = 'Dashboard';

  constructor(private router: Router) {

    this.router.events.subscribe(() => {

      const currentRoute = this.router.url;

      if (currentRoute.includes('dashboard')) {
        this.activeItem = 'Dashboard';
      }
      else if (currentRoute.includes('all-tasks')) {
        this.activeItem = 'All Tasks';
      }
    });

  }

  selectItem(item: string, route: string) {
    this.activeItem = item;
    this.router.navigate([route]);
  }
}
