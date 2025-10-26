// ===== components/side-menu/side-menu.component.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="backdrop"
      [class.visible]="navigationService.sideMenuOpen()"
      (click)="navigationService.closeSideMenu()">
    </div>
    
    <div 
      class="side-menu"
      [class.open]="navigationService.sideMenuOpen()">
      
      <div class="menu-content">
        <div class="profile-card">
          <div class="avatar">CZ</div>
          <h3 class="profile-name">Carl Zabala</h3>
          <p class="profile-phone">+63 912 345 6789</p>
        </div>

        <nav class="nav-items">
          <button class="nav-item active" (click)="navigateTo('menu')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span>Menu</span>
          </button>

          <button class="nav-item" (click)="navigateTo('cart')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span>Cart</span>
            <span class="badge" *ngIf="cartService.totalItems() > 0">
              {{ cartService.totalItems() }}
            </span>
          </button>

          <button class="nav-item" (click)="navigateTo('settings')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 1v6m0 6v6m-6-6h6m6 0h6"></path>
            </svg>
            <span>Settings</span>
          </button>

          <button class="nav-item" (click)="navigateTo('help')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <span>Help</span>
          </button>
        </nav>
      </div>

      <div class="footer">
        <p class="footer-text">Sarap. Sulit. Sigurado.</p>
        <p class="footer-copyright">© BUDBUD ®</p>
      </div>
    </div>
  `,
  styles: [`
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s;
      z-index: 40;
    }

    .backdrop.visible {
      opacity: 1;
      pointer-events: all;
    }

    .side-menu {
      position: fixed;
      top: 0;
      left: 0;
      height: 100%;
      width: 20rem;
      background: linear-gradient(180deg, #3338A0 0%, #C59560 100%);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      transform: translateX(-100%);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 50;
      display: flex;
      flex-direction: column;
    }

    .side-menu.open {
      transform: translateX(0);
    }

    .menu-content {
      padding: 1.5rem;
      flex: 1;
      overflow-y: auto;
    }

    .profile-card {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 1rem;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .avatar {
      width: 4rem;
      height: 4rem;
      border-radius: 0.75rem;
      background: #3338A0;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: bold;
      margin-bottom: 0.75rem;
    }

    .profile-name {
      color: white;
      font-weight: 600;
      font-size: 1.125rem;
      margin-bottom: 0.25rem;
    }

    .profile-phone {
      color: white;
      font-size: 0.875rem;
      opacity: 0.8;
    }

    .nav-items {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .nav-item {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border-radius: 0.75rem;
      background: transparent;
      color: white;
      border: none;
      cursor: pointer;
      transition: background 0.2s;
      font-size: 1rem;
      font-weight: 500;
    }

    .nav-item:hover {
      background: rgba(0, 0, 0, 0.2);
    }

    .nav-item.active {
      background: rgba(0, 0, 0, 0.2);
    }

    .nav-item span:first-of-type {
      flex: 1;
      text-align: left;
    }

    .badge {
      background: white;
      color: #3338A0;
      font-size: 0.75rem;
      font-weight: bold;
      padding: 0.25rem 0.5rem;
      border-radius: 9999px;
      margin-left: auto;
    }

    .footer {
      padding: 1.5rem;
      text-align: center;
    }

    .footer-text {
      color: white;
      font-size: 0.875rem;
      opacity: 0.8;
    }

    .footer-copyright {
      color: white;
      font-size: 0.75rem;
      opacity: 0.6;
      margin-top: 0.25rem;
    }
  `]
})
export class SideMenuComponent {
  constructor(
    public navigationService: NavigationService,
    public cartService: CartService
  ) {}

  navigateTo(page: string) {
    this.navigationService.navigateTo(page);
  }
}