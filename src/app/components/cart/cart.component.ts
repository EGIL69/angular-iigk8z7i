// ===== components/cart/cart.component.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-container">
      <div class="header">
        <button class="back-btn" (click)="navigationService.navigateTo('menu')">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 class="title">Your Orders</h1>
      </div>

      <div *ngIf="cartService.cartItems().length === 0" class="empty-cart">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="empty-icon">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <p class="empty-text">Your order is empty</p>
        <button class="browse-btn" (click)="navigationService.navigateTo('menu')">
          Browse Menu
        </button>
      </div>

      <div *ngIf="cartService.cartItems().length > 0" class="cart-content">
        <div class="cart-items">
          <div class="cart-item" *ngFor="let item of cartService.cartItems()">
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-price">₱{{ item.price }}</p>
            </div>
            <div class="quantity-controls">
              <button class="qty-btn minus" (click)="removeFromCart(item.id)">-</button>
              <span class="quantity">{{ item.quantity }}</span>
              <button class="qty-btn plus" (click)="addToCart(item)">+</button>
            </div>
            <p class="item-total">₱{{ item.price * item.quantity }}</p>
          </div>
        </div>

        <div class="cart-footer">
          <div class="total-section">
            <span class="total-label">Total:</span>
            <span class="total-price">₱{{ cartService.totalPrice() }}</span>
          </div>
          <button class="checkout-btn">Place Order</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
    .cart-container {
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

    .empty-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 24rem;
    }

    .empty-icon {
      color: #d1d5db;
      margin-bottom: 1rem;
    }

    .empty-text {
      color: #6b7280;
      font-size: 1.125rem;
      margin-bottom: 1.5rem;
    }

    .browse-btn {
      padding: 0.75rem 1.5rem;
      border-radius: 0.5rem;
      background: #3338A0;
      color: white;
      font-weight: 500;
      border: none;
      cursor: pointer;
    }

    .cart-content {
      padding-bottom: 10rem;
    }

    .cart-items {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .cart-item {
      background: white;
      border-radius: 1rem;
      padding: 1rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .item-info {
      flex: 1;
    }

    .item-name {
      font-weight: bold;
      color: #3338A0;
      margin-bottom: 0.25rem;
    }

    .item-price {
      font-size: 0.875rem;
      color: #FCC61D;
    }

    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .qty-btn {
      width: 2rem;
      height: 2rem;
      border-radius: 0.5rem;
      border: none;
      color: white;
      font-weight: bold;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .qty-btn.minus {
      background: #C59560;
    }

    .qty-btn.plus {
      background: #3338A0;
    }

    .quantity {
      font-weight: bold;
      width: 2rem;
      text-align: center;
    }

    .item-total {
      font-weight: bold;
      color: #3338A0;
      min-width: 4rem;
      text-align: right;
    }

    .cart-footer {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 1.5rem;
      background: white;
      box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
    }

    .total-section {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .total-label {
      font-size: 1.125rem;
      font-weight: 600;
      color: #3338A0;
    }

    .total-price {
      font-size: 1.5rem;
      font-weight: bold;
      color: #FCC61D;
    }

    .checkout-btn {
      width: 100%;
      padding: 1rem;
      border-radius: 0.75rem;
      background: #3338A0;
      color: white;
      font-size: 1.125rem;
      font-weight: bold;
      border: none;
      cursor: pointer;
    }
  `,
  ],
})
export class CartComponent {
  constructor(
    public navigationService: NavigationService,
    public cartService: CartService
  ) {}

  addToCart(item: any) {
    this.cartService.addToCart(item);
  }

  removeFromCart(itemId: number) {
    this.cartService.removeFromCart(itemId);
  }
}
