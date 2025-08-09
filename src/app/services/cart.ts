import { Injectable, signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  cart = signal<Product[]>([]);

  addToCart(product: Product) {
    this.cart.set([...this.cart(), product]);
  }

  clearCart() {
    this.cart.set([]);
  }

  deleteFromCart(productId: number) {
    this.cart.set(this.cart().filter((item) => item.id !== productId));
  }
}
