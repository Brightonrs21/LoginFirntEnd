import { Component } from '@angular/core';
import { CartService } from '../../service/cart/cart-service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-cart-page',
  imports: [NgFor],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {

  items: any = [];

  constructor(private cart: CartService) {
    this.items = cart.getCart();
  }

  getTotal(){
    return this.items.reduce((sum: number, item: any) => sum+item.price, 0);
  }
}
