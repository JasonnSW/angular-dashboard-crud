import { Routes } from '@angular/router';
import { Home } from './features/home/pages/home/home';
import { ProductList } from './features/product/pages/product-list/product-list';
import { DashboardLayout } from './shared/layouts/dashboard-layout/dashboard-layout';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },

  {
    path: '',
    component: DashboardLayout,
    children: [
      {
        path: 'products',
        component: ProductList,
        canActivate: [authGuard],
      },

      {
        path: 'products/add',
        loadComponent: () =>
          import('./features/product/pages/product-add/product-add').then((m) => m.ProductAdd),
        canActivate: [authGuard],
      },

      {
        path: 'products/edit/:id',
        loadComponent: () =>
          import('./features/product/pages/product-edit/product-edit').then((m) => m.ProductEdit),
      },

      {
        path: 'products/:id',
        loadComponent: () =>
          import('./features/product/pages/product-detail/product-detail').then(
            (m) => m.ProductDetail,
          ),
      },

      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/pages/user-list/user-list').then((m) => m.UserList),
      },

      {
        path: 'carts',
        loadComponent: () =>
          import('./features/carts/pages/cart-list/cart-list').then((m) => m.CartList),
      },
    ],
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login/login').then((m) => m.Login),
  },
];
