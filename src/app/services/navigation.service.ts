// ===== services/navigation.service.ts =====
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  currentPage = signal<string>('splash');
  sideMenuOpen = signal<boolean>(false);

  navigateTo(page: string) {
    this.currentPage.set(page);
    this.closeSideMenu();
  }

  openSideMenu() {
    this.sideMenuOpen.set(true);
  }

  closeSideMenu() {
    this.sideMenuOpen.set(false);
  }

  toggleSideMenu() {
    this.sideMenuOpen.set(!this.sideMenuOpen());
  }
}