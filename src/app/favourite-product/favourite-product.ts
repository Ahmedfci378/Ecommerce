import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Iproduct } from '../api/iproduct';
import { ServiceList } from '../api/service-list';

@Component({
  selector: 'app-favourite-product',
  imports: [AsyncPipe],
  templateUrl: './favourite-product.html',
  styleUrl: './favourite-product.css',
})
export class FavouriteProduct {
productDetails=inject(ServiceList).favSignal;


}
