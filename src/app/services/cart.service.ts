// ===== services/cart.service.ts =====
import { Injectable, signal, computed } from '@angular/core';

export interface FoodItem {
  id: number;
  name: string;
  price: number;
  description: string;
  color: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart = signal<CartItem[]>([]);
  
  cartItems = this.cart.asReadonly();
  
  totalItems = computed(() => 
    this.cart().reduce((sum, item) => sum + item.quantity, 0)
  );
  
  totalPrice = computed(() => 
    this.cart().reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );

  addToCart(item: FoodItem) {
    const currentCart = this.cart();
    const existingItem = currentCart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      this.cart.set(
        currentCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      this.cart.set([...currentCart, { ...item, quantity: 1 }]);
    }
  }

  removeFromCart(itemId: number) {
    const currentCart = this.cart();
    const existingItem = currentCart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem && existingItem.quantity > 1) {
      this.cart.set(
        currentCart.map(cartItem =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        )
      );
    } else {
      this.cart.set(currentCart.filter(cartItem => cartItem.id !== itemId));
    }
  }

  clearCart() {
    this.cart.set([]);
  }
}