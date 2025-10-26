// ===== components/help/help.component.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="help-container">
      <div class="header">
        <button class="back-btn" (click)="navigationService.navigateTo('menu')">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 class="title">Help & Support</h1>
      </div>

      <div class="help-list">
        <button class="help-item" *ngFor="let item of helpList">
          <span class="help-label">{{ item }}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .help-container {
      min-height: 100vh;
      background: #F7F7F7;
    }

    .header {
      padding: 1.5rem;
      background: #3338A0;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .back-btn {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
    }

    .title {
      font-size: 1.5rem;
      font-weight: bold;
      color: white;
    }

    .help-list {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .help-item {
      width: 100%;
      background: white;
      border-radius: 0.75rem;
      padding: 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: none;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: box-shadow 0.2s;
    }

    .help-item:hover {
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .help-label {
      font-weight: 500;
      color: #3338A0;
    }

    .help-item svg {
      color: #C59560;
    }
  `]
})
export class HelpComponent {
  helpList = [
    'FAQs',
    'Contact Support',
    'Report a Problem',
    'Terms of Service',
    'Privacy Policy'
  ];

  constructor(public navigationService: NavigationService) {}
}