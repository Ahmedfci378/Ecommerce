import { HttpClient } from '@angular/common/http';
import { EnvironmentInjector, Injectable, signal } from '@angular/core';
import { inject } from '@angular/core/primitives/di';
import { Iproduct } from './iproduct';
import { map } from 'rxjs/operators';
import { Enviroments } from '../enviroments/enviroments';

@Injectable({
  providedIn: 'root',
})
export class ServiceList {

  http=inject(HttpClient);
  
  
  selectedProductSignal=signal<Iproduct[]>([]);
  favSignal = signal<Iproduct[]>([]);
  getProductList() {
    return this.http.get<{ products: Iproduct[] }>(`${Enviroments.baseUrl}`)
      .pipe(
        map(response =>response.products) //فانكشن map جايبها من السيرش علشان كان بيجيلى ايرور ومش عارف 
        //loop على الarray ف ال html
      );
      }
 getSelectedProduct(product:Iproduct){

   return this.selectedProductSignal.update((products)=>[...products,product])
 }
 getSelectedFavouriteProduct(product:Iproduct){

  return this.favSignal.update((products)=>[...products,product])
}

// getFavouriteProducts(): Iproduct[] {
//   return this.products.filter(p => p.isFav);
// }

removeSelectedProduct(id: number) {
  this.selectedProductSignal.update((products) => products.filter((p) => p.id !== id));
}
 
}
