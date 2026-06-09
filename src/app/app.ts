import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // In teenon ko import karna zaroori hai
  template: `
    <nav class="navbar">
      <div class="logo">LearningPortal</div>
      <ul class="nav-links">
        <li><a routerLink="/home" routerLinkActive="active">Home</a></li>
        <li><a routerLink="/courses" routerLinkActive="active">Courses</a></li>
        <li><a routerLink="/about" routerLinkActive="active">About</a></li>
        <li><a routerLink="/contact" routerLinkActive="active">Contact</a></li>
      </ul>
    </nav>

    <main class="content-area">
      <router-outlet></router-outlet> 
    </main>
  `,
  styles: [`
    .navbar { display: flex; justify-content: space-between; align-items: center; background: #333; color: white; padding: 1rem 2rem; font-family: Arial, sans-serif; }
    .logo { font-size: 24px; font-weight: bold; color: #00bcd4; }
    .nav-links { display: flex; list-style: none; gap: 20px; margin: 0; padding: 0; }
    .nav-links a { color: white; text-decoration: none; font-weight: bold; padding: 5px 10px; transition: 0.3s; }
    .nav-links a.active { border-bottom: 2px solid #00bcd4; color: #00bcd4; }
    .content-area { padding: 30px; font-family: Arial, sans-serif; }
  `]
})
export class AppComponent {
  title = 'assignment5';
}