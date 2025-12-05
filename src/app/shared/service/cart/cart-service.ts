import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { threadId } from 'worker_threads';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  private cartItems = new BehaviorSubject<any[]>([]);
  cartItems$ = this.cartItems.asObservable();

  addToCart(product: any){
    const current = this.cartItems.value;
    this.cartItems.next([...current, product]);
  }

  getCart(){
    return this.cartItems.value;
  }

  clearCart(){
    this.cartItems.next([]);
  }
}
