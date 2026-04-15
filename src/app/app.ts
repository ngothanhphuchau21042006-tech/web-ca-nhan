import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { FooterComponent } from './components/footer/footer';
import { SidebarComponent } from './components/sidebar/sidebar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    HeaderComponent, 
    FooterComponent, 
    SidebarComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(public router: Router) {}

  shouldShowSidebar(): boolean {
    const url = this.router.url.split('?')[0];
    const hiddenPaths = ['/', '/home', '/home2'];
    // Ẩn sidebar trên trang home và trang admin
    return !hiddenPaths.includes(url) && !url.startsWith('/admin');
  }

  shouldShowHeaderFooter(): boolean {
    const url = this.router.url.split('?')[0];
    // Ẩn header/footer trên tất cả trang bắt đầu bằng /admin
    return !url.startsWith('/admin');
  }
}
