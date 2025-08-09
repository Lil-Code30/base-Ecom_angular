import { Component, input, inject } from '@angular/core';
import { Product } from '../../models/products.model';
import { Cart } from '../../services/cart';
import { Button } from '../../components/button/button';

@Component({
  selector: 'app-cart-item',
  imports: [Button],
  template: `
    <div class="flex items-center justify-between p-4 border-b">
      <div>
        <img
          [src]="item().image"
          [alt]="item().title"
          class="w-16 h-16 object-contain"
        />
      </div>
      <div>
        <h3 class="font-semibold">{{ item().title }}</h3>
        <p class="text-gray-500">{{ item().price }}</p>
      </div>
      <app-button label="Remove" (btnClicked)="onClickRemove()" />
    </div>
  `,
  styles: ``,
})
export class CartItem {
  item = input.required<Product>();
  cart = inject(Cart);

  onClickRemove() {
    this.cart.deleteFromCart(this.item().id);
  }
}
