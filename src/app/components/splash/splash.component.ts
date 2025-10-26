// ===== components/splash/splash.component.ts =====
import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-splash',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="splash-container"
      [class.slide-up]="slideUp()"
      (touchstart)="onTouchStart($event)"
      (touchmove)="onTouchMove($event)"
      (touchend)="onTouchEnd()">
      
      <div class="settings-icon">
        <div class="settings-circle"></div>
      </div>
      
      <div class="content">
        <h1 class="title">Bud<br/>bud</h1>
        <p class="tagline">SARAP. SULIT. SIGURADO.</p>
      </div>

      <svg class="wave" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path 
          fill="#FCC61D" 
          d="M0,160 C320,100 480,220 720,200 C960,180 1120,100 1440,140 L1440,320 L0,320 Z">
        </path>
      </svg>

      <div class="swipe-indicator">
        <div class="swipe-circle">
          <div class="arrow">↑</div>
        </div>
        <p class="swipe-text">Swipe up to continue</p>
      </div>
    </div>
  `,
  styles: [`
    .splash-container {
      position: fixed;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: #3338A0;
      transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .splash-container.slide-up {
      transform: translateY(-100%);
    }

    .settings-icon {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .settings-circle {
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: 2px solid white;
    }

    .content {
      position: relative;
      z-index: 10;
      text-align: center;
      padding: 0 2rem;
      margin-bottom: 8rem;
    }

    .title {
      font-size: 3.75rem;
      font-weight: bold;
      color: white;
      margin-bottom: 0.5rem;
      line-height: 1.1;
    }

    .tagline {
      color: white;
      font-size: 0.875rem;
      letter-spacing: 0.2em;
    }

    .wave {
      position: absolute;
      bottom: 0;
      width: 100%;
      height: 60%;
    }

    .swipe-indicator {
      position: absolute;
      bottom: 3rem;
      z-index: 20;
      text-align: center;
    }

    .swipe-circle {
      width: 4rem;
      height: 4rem;
      margin: 0 auto 0.75rem;
      border-radius: 50%;
      border: 2px solid white;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: bounce 2s infinite;
    }

    .arrow {
      color: white;
      font-size: 2rem;
    }

    .swipe-text {
      color: white;
      font-size: 0.875rem;
    }

    @keyframes bounce {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }
  `]
})
export class SplashComponent {
  slideUp = signal(false);
  private touchStartY = 0;
  private touchEndY = 0;

  constructor(private navigationService: NavigationService) {}

  onTouchStart(event: TouchEvent) {
    this.touchStartY = event.touches[0].clientY;
  }

  onTouchMove(event: TouchEvent) {
    this.touchEndY = event.touches[0].clientY;
  }

  onTouchEnd() {
    if (this.touchStartY - this.touchEndY > 50) {
      this.slideUp.set(true);
      setTimeout(() => {
        this.navigationService.navigateTo('landing');
      }, 700);
    }
  }
}