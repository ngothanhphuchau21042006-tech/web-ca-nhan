import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-apple',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './apple.html',
  styleUrl: './apple.scss'
})
export class ApplePage implements OnInit {
  products: any[] = [];
  loading = true;
  apiUrl = 'http://localhost:3000/api/products';

  constructor(
    private http: HttpClient,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.fetchAppleProducts();
  }

  fetchAppleProducts() {
    // Lấy sản phẩm có brand là APPLE hoặc category là Apple
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => {
        this.products = res.filter(p => 
          p.brand?.toUpperCase() === 'APPLE' || 
          p.category?.toLowerCase().includes('apple')
        ).map(p => ({
          ...p,
          image: p.img || p.image
        }));
        this.loading = false;
      },
      error: (err) => {
        console.error('Lỗi khi tải sản phẩm Apple:', err);
        this.loading = false;
      }
    });
  }

  addToCart(product: any, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
    alert(`Đã thêm ${product.title} vào giỏ hàng!`);
  }

  generateSlug(product: any): string {
    if (!product || !product.title) return '';
    if (product.slug) return product.slug;
    let slug = product.title.toLowerCase();
    slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    slug = slug.replace(/[đĐ]/g, "d");
    slug = slug.replace(/[^a-z0-9\s]/g, "");
    slug = slug.trim().replace(/\s+/g, "-");
    return slug;
  }

}
