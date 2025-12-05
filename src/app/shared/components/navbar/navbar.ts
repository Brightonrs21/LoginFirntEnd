import { Component } from '@angular/core';
import { CartService } from '../../service/cart/cart-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  cartCount=0;

  constructor(private cart: CartService){
    this.cart.cartItems$.subscribe(items => {
      this.cartCount = items.length;
    })
  }
}
