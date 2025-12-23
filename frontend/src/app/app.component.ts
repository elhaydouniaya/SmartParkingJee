import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <nav class="navbar">
        <div class="nav-content">
          <div class="logo" routerLink="/">
            <span class="logo-dot"></span>
            Parking<span class="bold">Smart</span>
          </div>
          <div class="nav-actions">
            <div class="nav-item" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Product</div>
            <div class="nav-item" routerLink="/reservations" routerLinkActive="active">Reservation</div>
            <div class="user-profile">
              <span class="username">[USERNAME]</span>
              <div class="avatar">JS</div>
            </div>
          </div>
        </div>
      </nav>
      <main class="content-area">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-shell { min-height: 100vh; }
    .navbar {
      height: 70px;
      background: var(--card-bg);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      padding: 0 40px;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .nav-content {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      font-size: 1.25rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 10px;
      letter-spacing: -0.5px;
    }
    .logo-dot {
      width: 12px;
      height: 12px;
      background: var(--accent-primary);
      border-radius: 3px;
    }
    .bold { font-weight: 700; color: var(--accent-primary); }
    .nav-actions { display: flex; align-items: center; gap: 30px; }
    .nav-item {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-secondary);
      cursor: pointer;
      transition: color 0.2s;
    }
    .nav-item:hover, .nav-item.active { color: var(--accent-primary); }
    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-left: 20px;
      border-left: 1px solid var(--border-color);
    }
    .username { font-size: 0.85rem; font-weight: 600; }
    .avatar {
      width: 35px;
      height: 35px;
      background: var(--accent-primary);
      color: white;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .content-area {
      max-width: 1200px;
      margin: 40px auto;
      padding: 0 20px;
    }
  `]
})
export class AppComponent {
  title = 'SmartParking';
}
