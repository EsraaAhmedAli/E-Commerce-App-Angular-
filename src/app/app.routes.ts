import { Routes } from '@angular/router';
import { ProductsGrid } from './pages/products-grid/products-grid';

export const routes: Routes = [
  {
   path:'',
   pathMatch:'full',
   redirectTo : 'products'
  },
 {
  path: "products",
  loadComponent: () =>
    import('./pages/products-grid/products-grid')
      .then(m => m.ProductsGrid),
},
{
  path:"wishlist",
  loadComponent: () => import('./pages/my-whishlist/my-whishlist'),
},
];
