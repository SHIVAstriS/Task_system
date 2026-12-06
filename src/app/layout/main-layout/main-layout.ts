import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-main-layout',
  imports: [Navbar, Sidebar,RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  selectedPage = 'Dashboard';
  onMenuSelected(item: string){
    this.selectedPage = item;
  }
}
