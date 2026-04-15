import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-phone-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './phone-page.html',
  styleUrl: './phone-page.scss'
})
export class PhonePage implements OnInit {
  products: any[] = [];
  loading = true;
  apiUrl = 'http://localhost:3000/api/products';
  
  categoryTitle = 'Điện Thoại Di Động';
  categoryDesc = 'Những mẫu điện thoại mới nhất, công nghệ đỉnh cao, giá tốt nhất.';
  heroBanner = 'linear-gradient(135deg, #007bff 0%, #1e293b 100%)';

  constructor(
    private http: HttpClient,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => {
        this.products = res.filter(p => 
          p.category?.toLowerCase().includes('điện thoại') || 
          p.category?.toLowerCase().includes('smartphone')
        ).map(p => ({
          ...p,
          image: p.img || p.image
        }));
        this.loading = false;
      },
      error: (err) => {
        console.error('Lỗi khi tải sản phẩm Điện Thoại:', err);
        this.loading = false;
      }
    });
  }

  addToCart(product: any, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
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
