import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart';
import { AuthService } from '../../services/auth';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice();
    });
  }

  increaseQty(item: CartItem) {
    if (item.cartId) this.cartService.updateQuantity(item.cartId, item.quantity + 1);
  }

  decreaseQty(item: CartItem) {
    if (item.cartId) {
      if (item.quantity > 1) {
        this.cartService.updateQuantity(item.cartId, item.quantity - 1);
      } else {
        this.removeItem(item.cartId);
      }
    }
  }

  removeItem(cartId: string) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?')) {
      this.cartService.removeFromCart(cartId);
    }
  }


  clearAll() {
    if (confirm('Xóa toàn bộ giỏ hàng?')) {
      this.cartService.clearCart();
    }
  }

  checkout() {
    const user = this.authService.getUser();
    if (!user) {
      alert('Vui lòng đăng nhập để thanh toán!');
      this.router.navigate(['/login']);
      return;
    }

    if (this.cartItems.length === 0) {
      alert('Giỏ hàng trống!');
      return;
    }

    // Chuyển hướng sang trang thanh toán
    this.router.navigate(['/checkout']);
  }
}

