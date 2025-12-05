import { Routes } from '@angular/router';
import { Login } from './shared/components/login/login';
import { Register } from './shared/components/register/register';
import { HomePage } from './shared/components/home-page/home-page';
import { CartPage } from './shared/components/cart-page/cart-page';
import { AddProduct } from './shared/components/add-product/add-product';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full'},
    { path: 'login', component: Login},
    { path: 'signup', component: Register},
    { path: 'home', component: HomePage},
    { path: 'cart', component: CartPage},
    { path: 'products', component: AddProduct}
];
