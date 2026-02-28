import { Component, computed, inject } from '@angular/core';
import { ViewPanel } from "../../directives/view-panel";
import { EcommerceStore } from '../../ecommerce-store';

@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanel],
  templateUrl: './summarize-order.html',
  styleUrl: './summarize-order.scss',
})
export class SummarizeOrder {
  store = inject(EcommerceStore);

  subtotal = computed(() => {
    return this.store.cartItems().reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  });

  tax = computed(() => {
    return Math.round(this.subtotal() * 0.05 * 100) / 100;
  }); 

  total = computed(() => {
    return (this.subtotal() - this.tax());
  });
}
