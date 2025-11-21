import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Iproduct } from '../api/iproduct';
import { ServiceList } from '../api/service-list';
import { FavouriteProduct } from '../favourite-product/favourite-product';
import { ProductCart } from '../product-cart/product-cart';
import { Productcard } from '../productcard/productcard';

@Component({
  selector: 'app-product-list',
  imports: [ProductCart,FavouriteProduct,Productcard,AsyncPipe],
templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  productList=inject(ServiceList);
  products=this.productList.getProductList();
  
  selectedProduct(product:Iproduct){
    return this.productList.getSelectedProduct(product);
  }
  favouriteProduct(product:Iproduct){
    return this.productList.getSelectedFavouriteProduct(product);
  }

}
