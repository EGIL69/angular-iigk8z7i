// ===== components/menu/menu.component.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';
import { CartService, FoodItem } from '../../services/cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="menu-container">
      <div class="header">
        <button class="menu-btn" (click)="navigationService.openSideMenu()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <h1 class="logo">Budbud <span class="registered">®</span></h1>
        <button class="cart-btn" (click)="navigationService.navigateTo('cart')">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span class="cart-badge" *ngIf="cartService.totalItems() > 0">
            {{ cartService.totalItems() }}
          </span>
        </button>
      </div>

      <div class="categories">
        <button class="category-btn active">Silog</button>
        <button class="category-btn">Budbod</button>
        <button class="category-btn">Sizzling</button>
      </div>

      <div class="food-grid">
        <div class="food-card" *ngFor="let item of foodItems">
          <div class="food-image" [style.background]="item.color">
            <span class="price-badge" [style.color]="item.color">₱{{ item.id }}</span>
            <span class="food-name-overlay">{{ item.name }}</span>
          </div>
          <div class="food-info">
            <h3 class="food-title">{{ item.name }}</h3>
            <p class="food-description">{{ item.description }}</p>
            <div class="food-footer">
              <span class="food-price">₱{{ item.price }}</span>
              <button class="add-btn" (click)="addToCart(item)">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="floating-cart" *ngIf="cartService.totalItems() > 0" (click)="navigationService.navigateTo('cart')">
        <div class="cart-info">
          <div class="cart-icon-container">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </div>
          <div>
            <p class="cart-items-text">{{ cartService.totalItems() }} items in cart</p>
            <p class="cart-tap-text">Tap to view cart</p>
          </div>
        </div>
        <button class="view-cart-btn">View Cart</button>
      </div>
    </div>
  `,
  styles: [`
    .menu-container {
      min-height: 100vh;
      padding-bottom: 6rem;
      background: #F7F7F7;
    }

    .header {
      position: sticky;
      top: 0;
      z-index: 30;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #F7F7F7;
    }

    .menu-btn, .cart-btn {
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
      position: relative;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: #3338A0;
    }

    .registered {
      color: #FCC61D;
    }

    .cart-badge {
      position: absolute;
      top: -0.5rem;
      right: -0.5rem;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 50%;
      background: #FCC61D;
      color: white;
      font-size: 0.75rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .categories {
      padding: 0 1.5rem 1.5rem;
      display: flex;
      gap: 0.75rem;
    }

    .category-btn {
      padding: 0.5rem 1.5rem;
      border-radius: 9999px;
      border: none;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .category-btn.active {
      background: #3338A0;
      color: white;
    }

    .category-btn:not(.active) {
      background: white;
      color: #3338A0;
    }

    .food-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      padding: 0 1.5rem;
    }

    .food-card {
      background: white;
      border-radius: 1rem;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .food-image {
      height: 8rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.5rem;
      font-weight: bold;
      position: relative;
    }

    .price-badge {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      background: white;
      font-size: 0.75rem;
      font-weight: bold;
      padding: 0.25rem 0.5rem;
      border-radius: 9999px;
    }

    .food-name-overlay {
      position: relative;
      z-index: 1;
    }

    .food-info {
      padding: 1rem;
    }

    .food-title {
      font-weight: bold;
      color: #3338A0;
      margin-bottom: 0.25rem;
    }

    .food-description {
      font-size: 0.75rem;
      color: #6b7280;
      margin-bottom: 0.75rem;
    }

    .food-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .food-price {
      font-size: 1.125rem;
      font-weight: bold;
      color: #FCC61D;
    }

    .add-btn {
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      background: #3338A0;
      color: white;
      font-size: 0.875rem;
      font-weight: 500;
      border: none;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .add-btn:hover {
      transform: scale(1.05);
    }

    .floating-cart {
      position: fixed;
      bottom: 1.5rem;
      left: 1.5rem;
      right: 1.5rem;
      padding: 1rem;
      border-radius: 1rem;
      background: #3338A0;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
    }

    .cart-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .cart-icon-container {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: #FCC61D;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .cart-items-text {
      color: white;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .cart-tap-text {
      color: white;
      font-size: 0.75rem;
      opacity: 0.8;
    }

    .view-cart-btn {
      padding: 0.5rem 1.5rem;
      border-radius: 0.5rem;
      background: #FCC61D;
      color: #3338A0;
      font-weight: 500;
      border: none;
      cursor: pointer;
    }
  `]
})
export class MenuComponent {
  foodItems: FoodItem[] = [
    { id: 1, name: 'Tapsilog', price: 120, description: 'Tender beef tapa with garlic rice and egg', color: '#3338A0' },
    { id: 2, name: 'Longsilog', price: 110, description: 'Filipino longganisa with garlic rice and egg', color: '#C59560' },
    { id: 3, name: 'Bangsilog', price: 130, description: 'Milkfish with garlic rice and egg', color: '#FCC61D' },
    { id: 4, name: 'Cornsilog', price: 100, description: 'Corned beef with garlic rice and egg', color: '#3338A0' }
  ];

  constructor(
    public navigationService: NavigationService,
    public cartService: CartService
  ) {}

  addToCart(item: FoodItem) {
    this.cartService.addToCart(item);
  }
}