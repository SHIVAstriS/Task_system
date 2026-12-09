import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  isLightMode = localStorage.getItem('theme') === 'light';

  constructor() {
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isLightMode = !this.isLightMode;
    this.applyTheme();
  }

  applyTheme(): void {
    document.body.classList.toggle('light-mode', this.isLightMode);

    localStorage.setItem(
      'theme',
      this.isLightMode ? 'light' : 'dark'
    );
  }
}