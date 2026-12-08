
import { Component,Input,Output,EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
    @Input() isOpen = true;
    @Output() closeSidebar = new EventEmitter<void>();
  isCollapsed = false;

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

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

  

    selectItem(name: string, path: string) {
    this.activeItem = name;
    this.router.navigateByUrl('/' + path);
  }

}
