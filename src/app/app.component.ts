// ===== app.component.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SplashComponent } from './components/splash/splash.component';
import { LandingComponent } from './components/landing/landing.component';
import { MenuComponent } from './components/menu/menu.component';
import { CartComponent } from './components/cart/cart.component';
import { SettingsComponent } from './components/settings/settings.component';
import { HelpComponent } from './components/help/help.component';
import { SideMenuComponent } from './components/side-menu/side-menu.component';
import { NavigationService } from './services/navigation.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SplashComponent,
    LandingComponent,
    MenuComponent,
    CartComponent,
    SettingsComponent,
    HelpComponent,
    SideMenuComponent
  ],
  template: `
    <div class="app-container">
      <app-splash *ngIf="navigationService.currentPage() === 'splash'"></app-splash>
      <app-landing *ngIf="navigationService.currentPage() === 'landing'"></app-landing>
      <app-menu *ngIf="navigationService.currentPage() === 'menu'"></app-menu>
      <app-cart *ngIf="navigationService.currentPage() === 'cart'"></app-cart>
      <app-settings *ngIf="navigationService.currentPage() === 'settings'"></app-settings>
      <app-help *ngIf="navigationService.currentPage() === 'help'"></app-help>
      <app-side-menu></app-side-menu>
    </div>
  `,
  styles: [`
    .app-container {
      width: 100%;
      height: 100vh;
      overflow: hidden;
      position: relative;
    }
  `]
})
export class AppComponent {
  constructor(
    public navigationService: NavigationService,
    public cartService: CartService
  ) {}
}