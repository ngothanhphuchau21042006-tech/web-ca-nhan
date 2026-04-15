import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductsComponent } from './pages/products/products';
import { PromotionsComponent } from './pages/promotions/promotions';
import { ContactComponent } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Profile } from './pages/profile/profile';
import { Home2 } from './pages/home2/home2';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Cart } from './pages/cart/cart';
import { BlogComponent } from './pages/blog/blog';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail';
import { Admin } from './pages/admin/admin';
import { ApplePage } from './pages/apple/apple';
import { CategoryPage } from './pages/category-page/category-page';
import { CheckoutComponent } from './pages/checkout/checkout';
import { CheckoutSuccessComponent } from './pages/checkout-success/checkout-success';

export const routes: Routes = [
  { path: '', component: Home2 },
  { path: 'home', component: Home2 },
  { path: 'home1', component: HomeComponent },
  { path: 'admin', component: Admin }, // Route Admin
  { path: 'products', component: ProductsComponent },
  { path: 'product/:slug', component: ProductDetail }, // Route Chi Tiết với Slug
  { path: 'category/:type', component: CategoryPage }, // Generic Category Route
  { path: 'apple', component: CategoryPage , data: { type: 'apple' } }, // Optional: specific path points to generic too
  { path: 'cart', component: Cart }, // Thêm trang giỏ hàng
  { path: 'checkout', component: CheckoutComponent },
  { path: 'checkout-success', component: CheckoutSuccessComponent },
  { path: 'promotions', component: PromotionsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'profile', component: Profile },
  { path: 'blog', component: BlogComponent },
  { path: 'blog/:id', component: BlogDetailComponent },
  { path: '**', redirectTo: '' }
];