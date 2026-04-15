import { Component, OnInit, OnDestroy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-category-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './category-page.html',
  styleUrl: './category-page.scss'
})
export class CategoryPage implements OnInit, OnDestroy {
  categoryName = '';
  products: any[] = [];
  loading = true;
  private routeSub: Subscription | undefined;
  apiUrl = 'http://localhost:3000/api/products';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cartService: CartService,
    private titleService: Title
  ) {}

  ngOnInit() {
    this.routeSub = this.route.params.subscribe(params => {
      this.categoryName = params['type'] || this.route.snapshot.data['type'] || '';
      this.titleService.setTitle(`${this.translateCategory(this.categoryName)} | PHSTORE`);
      this.fetchCategoryProducts();
    });
  }

  ngOnDestroy() {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  fetchCategoryProducts() {
    this.loading = true;
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => {
        const cat = this.categoryName.toLowerCase();
        
        this.products = res.filter(p => {
          const pCat = (p.category || '').toLowerCase();
          const pBrand = (p.brand || '').toLowerCase();
          
          if (cat === 'apple') {
            return pBrand === 'apple' || pCat.includes('apple');
          }
          if (cat === 'dien-thoai') {
            // Bao gồm tất cả điện thoại ngoại trừ Apple nếu muốn lọc kỹ, 
            // nhưng ở đây cứ lấy hết điện thoại/smartphone
            return pCat.includes('điện thoại') || pCat.includes('smartphone');
          }
          if (cat === 'laptop') {
            return pCat.includes('laptop') || pCat.includes('máy tính xách tay');
          }
          if (cat === 'phu-kien') {
            return pCat.includes('phụ kiện') || pCat.includes('chuột') || pCat.includes('bàn phím') || pCat.includes('tai nghe');
          }
          if (cat === 'dong-ho') {
            return pCat.includes('đồng hồ') || pCat.includes('watch');
          }
          if (cat === 'pc-may-in') {
            return pCat.includes('pc') || pCat.includes('máy in') || pCat.includes('màn hình');
          }
          
          return pCat.includes(cat) || pBrand.includes(cat);
        }).map(p => ({
          ...p,
          image: p.img || p.image
        }));
        
        this.loading = false;
      },
      error: (err) => {
        console.error('Lỗi khi tải sản phẩm:', err);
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


  translateCategory(cat: string): string {
    const table: any = {
      'apple': 'Sản phẩm Apple',
      'dien-thoai': 'Điện thoại di động',
      'laptop': 'Máy tính xách tay',
      'phu-kien': 'Phụ kiện công nghệ',
      'dong-ho': 'Đồng hồ thông minh',
      'pc-may-in': 'PC & Máy in'
    };
    return table[cat] || cat.toUpperCase();
  }
}
