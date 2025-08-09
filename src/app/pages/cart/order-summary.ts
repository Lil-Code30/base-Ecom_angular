import { Component, computed, inject } from '@angular/core';
import { Cart } from '../../services/cart';
import { PrimaryButton } from '../../components/primary-button/primary-button';

@Component({
  selector: 'app-order-summary',
  imports: [PrimaryButton],
  template: `
    <div class="border border-gray-200 mt-4 p-4 rounded shadow">
      <div class="mb-4">
        <h3 class="font-semibold text-xl md:text-2xl text-black">
          Order Summary
        </h3>
        <p class="text-gray-500">
          Total items:
          <span class="font-bold text-black">{{ cart.cart().length }}</span>
        </p>
        <p class="text-gray-500">
          Total price:
          <span class="font-bold text-black">{{ total() }} $CAD</span>
        </p>
      </div>
      <app-primary-button [label]="'Checkout'" />
    </div>
  `,
  styles: ``,
})
export class OrderSummary {
  cart = inject(Cart);

  total = computed(() => {
    let total = 0;
    for (const item of this.cart.cart()) {
      total += item.price;
    }

    return total.toFixed(2);
  });
}
