import { Routes } from '@angular/router';
import { Cart } from './cart/cart';
import { Contact } from './contact/contact';
import { PageNotFound } from './page-not-found/page-not-found';
import { Home } from './home/home';
import { About } from './about/about';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'cart',component:Cart},
    {path:'contact',component:Contact},
    {path:'about',component:About},
    {path:'**',component:PageNotFound}
];
