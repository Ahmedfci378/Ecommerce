import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServiceList } from '../api/service-list';

@Component({
  selector: 'app-product-details',
  imports: [AsyncPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  productDetails=inject(ServiceList).selectedProductSignal;
  userId=0;
  activeRoute=inject(ActivatedRoute);
  constructor(){
    this.activeRoute.params.subscribe((params:any)=>{
      this.userId=params['id'];
      
    })

    
  }
}

