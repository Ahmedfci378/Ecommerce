import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FavouriteProduct } from './favourite-product/favourite-product';
import { Nav } from './nav/nav';
import { ProductCart } from './product-cart/product-cart';
import { ProductList } from './product-list/product-list';
// 
@Component({
  selector: 'app-root',
  imports: [ProductList,RouterOutlet,Nav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
