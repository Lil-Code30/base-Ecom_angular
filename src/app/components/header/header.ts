import { Component, inject } from '@angular/core';
import { PrimaryButton } from '../primary-button/primary-button';
import { LucideAngularModule, ShoppingCart, Menu } from 'lucide-angular';
import { Cart } from '../../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton, LucideAngularModule, RouterLink],
  template: `
    <div
      class="bg-slate-100 px-4 py-3 shadow-md flex justify-between items-center"
    >
      <a class="flex items-center gap-3" routerLink="/">
        <lucide-icon
          [img]="MenuIcon"
          class="w-6 h-6 text-gray-700"
        ></lucide-icon>
        <h1 class="text-xl font-bold text-gray-800">My Store</h1>
      </a>

      <div class="flex items-center gap-2">
        <lucide-icon
          [img]="ShoppingCartIcon"
          class="w-5 h-5 text-gray-600"
        ></lucide-icon>
        <app-primary-button
          [label]="'Cart (' + cartService.cart().length + ')'"
          (btnClicked)="onCartButtonClick()"
          routerLink="/cart"
        />
      </div>
    </div>
  `,
  styles: `
  `,
})
export class Header {
  MenuIcon = Menu;
  ShoppingCartIcon = ShoppingCart;

  cartService = inject(Cart);

  onCartButtonClick() {
    console.log('Cart button clicked!');
  }
}
