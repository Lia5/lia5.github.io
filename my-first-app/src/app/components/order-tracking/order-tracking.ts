import { Component } from '@angular/core';

type OrderStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled';

@Component({
  selector: 'order-tracking',
  imports: [],
  templateUrl: './order-tracking.html',
  styleUrl: './order-tracking.css',
})
export class OrderTracking {
  protected orderStatus: OrderStatus = 'pending';

  protected setStatus(status: OrderStatus): void {
    this.orderStatus = status;
  }
}