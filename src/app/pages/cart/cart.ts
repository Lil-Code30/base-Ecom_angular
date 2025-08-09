import { Component, inject } from '@angular/core';
import { Cart as CartService } from '../../services/cart';
import { RouterLink } from '@angular/router';
import { CartItem } from './cart-item';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, CartItem],
  template: `
    <div class="p-2  my-4 w-full md:w-3/4 lg:w-2/3 xl:w-1/2 mx-auto">
      <p class="bg-slate-100 py-2 px-4 mb-2">
        <a routerLink="/" class="underline">Go to Home</a> / Cart
      </p>
      <section>
        <h2 class="text-lg md:text-4xl font-semibold text-center mt-2 mb-4">
          Shopping Cart
        </h2>
        @if(cartItems.length > 0) {
        <div class="flex flex-col gap-y-4 p-2">
          @for (item of cartItems; track item.id) {
          <app-cart-item [item]="item" />
          }
        </div>
        } @else {
        <div class="flex items-center justify-center  mx-auto h-48">
          <p class="text-gray-500 text-xl md:text-3xl">Your cart is empty.</p>
        </div>
        }
      </section>
    </div>
  `,
  styles: ``,
})
export class Cart {
  cartService = inject(CartService);

  cartItems = this.cartService.cart();
}
