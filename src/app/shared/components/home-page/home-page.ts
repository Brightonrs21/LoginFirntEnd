import { Component } from '@angular/core';
import { Product } from '../../model/product.model';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-home-page',
  imports: [Navbar],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
products: Product[] = [
    // Sample data (add more as needed)
    { id: 1, name: 'Sample Laptop with High Performance', imageUrl: 'images.unsplash.com', price: 65999, originalPrice: 99999, discount: '34% off', rating: 4.5, reviews: 1200 },
    { id: 2, name: 'Stylish Headphones with Noise Cancellation', imageUrl: 'images.unsplash.com', price: 1599, originalPrice: 2499, discount: '36% off', rating: 4.2, reviews: 850 },
    { id: 3, name: 'Modern Smartwatch Fitness Tracker', imageUrl: 'images.unsplash.com', price: 4999, originalPrice: 7999, discount: '37% off', rating: 4.6, reviews: 2100 },
  ]
}
