import { Component, input, inject } from '@angular/core';
import { Product } from '../../../models/products.model';
import { PrimaryButton } from '../../../components/primary-button/primary-button';
import { Cart } from '../../../services/cart';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButton],
  template: `
    <div
      class="w-full h-full border p-4 rounded shadow-md hover:shadow-lg transition-shadow flex flex-col relative"
    >
      <div class="w-full h-48 mb-4">
        <img
          [src]="product().image"
          [alt]="product().title"
          class="object-contain w-full h-full"
        />
      </div>
      <div class="mt-auto w-full">
        <h2 class="text-lg font-semibold">{{ product().title }}</h2>
        <p class="text-gray-600 mb-2 text-sm py-1">
          {{ product().price.toFixed(2) }} $CAD
        </p>
        <app-primary-button
          label="Add to Cart"
          class="w-full"
          (btnClicked)="onAddToCart()"
        />
      </div>
      <span
        class="absolute top-2 right-3 text-sm px-2 py-1 rounded"
        [class]="
          product().stock
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        "
      >
        @if (product().stock ){
        {{ product().stock }} In Stock } @else { Out of Stock }
      </span>
    </div>
  `,
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();

  cartService = inject(Cart);

  onAddToCart() {
    this.cartService.addToCart(this.product());
  }
}
