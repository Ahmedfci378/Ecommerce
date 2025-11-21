import { Routes } from '@angular/router';
import { FavouriteProduct } from './favourite-product/favourite-product';
import { ProductCart } from './product-cart/product-cart';
import { ProductDetails } from './product-details/product-details';
import { ProductList } from './product-list/product-list';
import { NotFound } from './not-found/not-found';
import { authGuardGuard } from './auth-guard-guard';
import { Reactiveform } from './reactiveform/reactiveform';
import { Notification } from './notification/notification';

export const routes: Routes = [
    {path:'',redirectTo:'productlist',pathMatch:'full'},
    {path:'productlist',component:ProductList,canActivate:[authGuardGuard]},
    // {path:'productcart',component:ProductCart},
    // {path:'favproduct',component:FavouriteProduct},
    {path:'details/:id',component:ProductDetails},
    { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
    {path:'reactiveform',component:Reactiveform},
    {path:'notification',component:Notification},
     {path:'**',component:NotFound}
];
