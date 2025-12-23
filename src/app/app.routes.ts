    import { Routes } from '@angular/router';
    import { HomeComponent } from './home/home';
    import { Login } from './login/login';
    import { ItemNode } from './item-node/item-node';
    import { InsertItem } from './insert-item/insert-item';
import { Register } from './register/register';
import { auth1Guard } from './auth1-guard';
    

    export const routes: Routes = [
        { path: '', redirectTo: 'home', pathMatch: 'full' },
        {path: 'home', component: HomeComponent, canActivate: [auth1Guard]  },
        {path: 'login', component: Login},
        {path: 'items', component: ItemNode, canActivate: [auth1Guard]},

        
        {path: 'insert', component: InsertItem, canActivate: [auth1Guard]},  
        {path: 'register', component: Register},
        {path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [auth1Guard]},
        {path: 'profile', loadComponent: () => import('./profile/profile').then(m => m.ProfileComponent), canActivate: [auth1Guard]},
        // Product detail routes
        {
            path: 'product/:id',
            loadComponent: () => import('./product-detail/product-detail').then(m => m.ProductDetailComponent),
            canActivate: [auth1Guard]
        },
        {
            path: 'product/:id/reviews',
            loadComponent: () => import('./product-reviews/product-reviews').then(m => m.ProductReviewsComponent),
            canActivate: [auth1Guard]
        },
        { path: '**', redirectTo: '/login' }
    ];
