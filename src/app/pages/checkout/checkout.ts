import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../../services/cart';
import { AuthService } from '../../services/auth';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;
  
  checkoutForm = {
    fullName: '',
    phone: '',
    address: '',
    paymentMethod: 'cod'
  };

  isSubmitting = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (!user) {
      alert('Vui lòng đăng nhập để thanh toán!');
      this.router.navigate(['/login']);
      return;
    }
    
    // Auto fill user details if available
    this.checkoutForm.fullName = user.fullname || user.name || '';
    this.checkoutForm.phone = user.phone || '';
    this.checkoutForm.address = user.address || '';

    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice();
    });

    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  placeOrder() {
    if (this.isSubmitting) return;

    if (!this.checkoutForm.fullName || !this.checkoutForm.phone || !this.checkoutForm.address) {
      alert('Vui lòng điền đầy đủ thông tin giao hàng!');
      return;
    }

    const user = this.authService.getUser();
    if (!user) {
      alert('Phiên đăng nhập đã hết hạn.');
      this.router.navigate(['/login']);
      return;
    }
    
    this.isSubmitting = true;

    // Combine into a single string for backend since Order schema only has 'address'
    const paymentMethodText = this.checkoutForm.paymentMethod === 'cod' ? 'Thanh toán tiền mặt khi nhận hàng (COD)' : 'Chuyển khoản ngân hàng';
    const fullAddress = `${this.checkoutForm.fullName} | ${this.checkoutForm.phone} | ${this.checkoutForm.address} | PT: ${paymentMethodText}`;

    const orderData = {
      userId: user.id || user._id,
      items: this.cartItems.map(item => ({
        productId: item._id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        img: item.img
      })),
      totalAmount: this.totalPrice,
      address: fullAddress
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (res) => {
        this.cartService.clearCart();
        this.isSubmitting = false;
        this.router.navigate(['/checkout-success']);
      },
      error: (err) => {
        console.error('Checkout error', err);
        alert('Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại sau.');
        this.isSubmitting = false;
      }
    });
  }
}
