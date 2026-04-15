import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  cartId?: string;
  _id: string;
  title: string;
  price: number;
  img: string;
  quantity: number;
  brand?: string;
  slug?: string;
}


@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {
    // Tải giỏ hàng từ LocalStorage nếu có
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
      this.cartItemsSubject.next(this.cartItems);
    }
  }

  addToCart(product: any) {
    // Tạo khóa duy nhất cho mỗi tổ hợp sản phẩm + biến thể
    const uniqueId = `${product._id}_${product.selectedColor || ''}_${product.selectedStorage || ''}`;
    
    const existingItem = this.cartItems.find(item => item.cartId === uniqueId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cartItems.push({
        cartId: uniqueId, // ID duy nhất trong giỏ hàng
        _id: product._id,
        slug: product.slug,
        title: `${product.title} ${product.selectedStorage || ''} ${product.selectedColor || ''}`,
        price: product.price,
        img: product.img || product.image,
        brand: product.brand,
        quantity: 1
      } as any);
    }

    this.updateCart();
  }


  removeFromCart(cartId: string) {
    this.cartItems = this.cartItems.filter(item => item.cartId !== cartId);
    this.updateCart();
  }

  updateQuantity(cartId: string, quantity: number) {
    const item = this.cartItems.find(item => item.cartId === cartId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(cartId);
      } else {
        this.updateCart();
      }
    }
  }

  clearCart() {
    this.cartItems = [];
    this.updateCart();
  }

  getTotalPrice() {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getTotalItems() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  private updateCart() {
    this.cartItemsSubject.next([...this.cartItems]);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }
}
