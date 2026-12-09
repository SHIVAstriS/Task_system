
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../services/auth';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {


  @Input() currentPage = 'Dashboard';
  @Output() toggleSidebar = new EventEmitter<void>();

  showProfileMenu = false;

  constructor(
    private router: Router,
    public authService: AuthService,
    public themeService: ThemeService
  ) {

    this.updatePageName();

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.updatePageName();
      });
  }
  toggleTheme(): void {
    this.themeService.toggleTheme();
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

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  signOut(): void {
    this.authService.logout();
    this.showProfileMenu = false;
    this.router.navigateByUrl('/sign-in');
  }
}
