// ===== components/landing/landing.component.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="landing-container">
      <div class="header">
        <button class="menu-btn" (click)="navigationService.openSideMenu()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <div class="content">
        <h2 class="welcome-title">Welcome to Budbud</h2>
        <p class="welcome-text">
          Click the menu button to explore our delicious food ordering app!
        </p>

        <div class="icon-container">
          <div class="gradient-circle">
            <div class="white-circle">
              <div class="checkmark">✓</div>
            </div>
          </div>
        </div>

        <h3 class="tagline-title">Sarap. Sulit. Sigurado.</h3>
        <p class="tagline-text">
          Experience the best food delivery service in your area.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .landing-container {
      min-height: 100vh;
      background: #F7F7F7;
    }

    .header {
      padding: 1.5rem;
    }

    .menu-btn {
      width: 3rem;
      height: 3rem;
      border-radius: 0.5rem;
      background: #3338A0;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .menu-btn:hover {
      transform: scale(1.05);
    }

    .content {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 3rem 2rem;
      text-align: center;
    }

    .welcome-title {
      font-size: 1.875rem;
      font-weight: bold;
      color: #3338A0;
      margin-bottom: 1rem;
    }

    .welcome-text {
      color: #6b7280;
      margin-bottom: 3rem;
      max-width: 28rem;
    }

    .icon-container {
      position: relative;
      margin-bottom: 2rem;
    }

    .gradient-circle {
      width: 8rem;
      height: 8rem;
      border-radius: 50%;
      background: linear-gradient(135deg, #3338A0 0%, #C59560 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }

    .white-circle {
      width: 4rem;
      height: 4rem;
      border-radius: 50%;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .checkmark {
      font-size: 2.5rem;
    }

    .tagline-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: #3338A0;
      margin-bottom: 0.5rem;
    }

    .tagline-text {
      color: #6b7280;
      font-size: 0.875rem;
      max-width: 28rem;
    }
  `]
})
export class LandingComponent {
  constructor(public navigationService: NavigationService) {}
}