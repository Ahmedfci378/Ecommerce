import { AsyncPipe, CommonModule, CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Iproduct } from '../api/iproduct';
import { ServiceList } from '../api/service-list';
import { FavouriteProduct } from '../favourite-product/favourite-product';
import { DescslicePipe } from '../pipe/descslice-pipe';
import { ProductCart } from '../product-cart/product-cart';

@Component({
  selector: 'app-productcard',
  imports: [ProductCart,FavouriteProduct,CurrencyPipe,CommonModule,DescslicePipe,AsyncPipe],
  templateUrl: './productcard.html',
  styleUrl: './productcard.css',
})
export class Productcard {
  productList=inject(ServiceList);
  products=this.productList.getProductList();
  product=input.required<Iproduct>();
  
  selectedProduct(product:Iproduct){
    return this.productList.getSelectedProduct(product);
  }
  favouriteProduct(product:Iproduct){
    return this.productList.getSelectedFavouriteProduct(product);
  }

}
