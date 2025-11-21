import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
// import { Iproduct } from '../api/iproduct';
import { ServiceList } from '../api/service-list';
import { Shadow } from '../directive/shadow';

@Component({
  selector: 'app-product-cart',
  imports: [Shadow,RouterLink,AsyncPipe],
  templateUrl: './product-cart.html',
  styleUrl: './product-cart.css',
})
export class ProductCart {
  service = inject(ServiceList);
  selectedProducts = this.service.selectedProductSignal;

  removeProduct(id: number) {
    this.service.removeSelectedProduct(id);
  }
}

