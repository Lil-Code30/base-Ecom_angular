import { Component, signal } from '@angular/core';
import { Product } from '../../models/products.model';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  template: `
    <div
      class="p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-4 w-full md:w-3/4 lg:w-2/3 xl:w-1/2 mx-auto"
    >
      @for (product of products(); track product.id){
      <app-product-card [product]="product" />
      }
    </div>
  `,
  styles: ``,
})
export class ProductsList {
  async ngOnInit() {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    // set the products
    this.products.set(data);
  }

  products = signal<Product[]>([]);
}
