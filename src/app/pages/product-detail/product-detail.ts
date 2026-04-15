import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  product: any = null;
  loading: boolean = true;
  error: string = '';
  displayPrice: number = 0;
  
  // Biến thể đang được chọn
  selectedColor: string = '';
  selectedStorage: string = '';
  selectedVariant: any = {}; // Lưu các tùy chọn từ mảng variants

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private cartService: CartService,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    // Lấy SLUG từ URL
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        // Nếu slug trông giống ID MongoDB (24 ký tự hex) thì thử tìm theo ID
        if (slug.length === 24 && /^[0-9a-fA-F]+$/.test(slug)) {
          this.fetchProductDetail(slug);
        } else {
          // Ngược lại thì tìm qua API slug
          this.fetchProductDetailBySlug(slug);
        }
      } else {
        this.error = 'Không tìm thấy thông tin Sản Phẩm.';
        this.loading = false;
      }
    });

  }

  fetchProductDetail(id: string) {
    const cacheKey = 'product_id_' + id;
    this.hydrateFromCache(cacheKey);

    this.http.get<any>(`http://localhost:3000/api/products/${id}`).subscribe({
      next: (data) => {
        localStorage.setItem(cacheKey, JSON.stringify(data));
        this.processProductData(data);
      },
      error: (err) => {
        console.error('Lỗi khi tải sản phẩm:', err);
        if (!this.product) {
          this.error = 'Không tìm thấy Sản phẩm hoặc Máy chủ đang bị lỗi.';
          this.loading = false;
        }
      }
    });
  }

  fetchProductDetailBySlug(slug: string) {
    const cacheKey = 'product_slug_' + slug;
    this.hydrateFromCache(cacheKey);

    this.http.get<any>(`http://localhost:3000/api/products/slug/${slug}`).subscribe({
      next: (data) => {
        localStorage.setItem(cacheKey, JSON.stringify(data));
        this.processProductData(data);
      },
      error: (err) => {
        console.error('Lỗi khi tải sản phẩm qua slug:', err);
        if (!this.product) {
          this.error = 'Không tìm thấy Sản phẩm.';
          this.loading = false;
        }
      }
    });
  }

  private hydrateFromCache(cacheKey: string) {
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      try {
        this.processProductData(JSON.parse(cachedData));
        this.loading = false; // Ngừng loading hiển thị vì đã có dữ liệu từ Cache
      } catch (e) {
        this.loading = true;
      }
    } else {
      this.loading = true;
    }
  }
  processProductData(data: any) {
    this.product = data;
    this.titleService.setTitle(`${this.product.title} | PHSTORE`);
    // Mac định chọn cái đầu tiên
    if (data.colors && data.colors.length > 0) this.selectedColor = data.colors[0];
    if (data.storages && data.storages.length > 0) this.selectedStorage = data.storages[0];
    
    if (data.variants && data.variants.length > 0) {
        data.variants.forEach((v: any) => {
            this.selectedVariant[v.name] = v.options[0];
        });
    }
    
    this.calculatePrice();
    this.loading = false;
  }


  calculatePrice() {
    if (!this.product) return;
    
    let extraPrice = 0;
    
    // Giả định tăng giá dựa trên dung lượng (GB)
    if (this.selectedStorage) {
        const storages = this.product.storages || [];
        const index = storages.indexOf(this.selectedStorage);
        if (index > 0) {
            extraPrice += index * 2500000; // Mỗi cấp dung lượng tăng 2.5tr
        }
    }
    
    // Có thể thêm logic cho biến thể khác
    this.displayPrice = this.product.price + extraPrice;
  }


  addToCart() {
    if (this.product) {
      // Tạo một bản sao sản phẩm kèm thông tin biến thể
      const productToAdd = {
          ...this.product,
          price: this.displayPrice, // Dùng giá đã chọn
          selectedColor: this.selectedColor,
          selectedStorage: this.selectedStorage,
          selectedVariant: this.selectedVariant
      };
      this.cartService.addToCart(productToAdd);
      alert(`Đã thêm "${this.product.title}" (${this.selectedStorage || ''} ${this.selectedColor || ''}) vào giỏ hàng!`);
    }
  }

  selectColor(color: string) {
      this.selectedColor = color;
      this.calculatePrice();
  }

  selectStorage(storage: string) {
      this.selectedStorage = storage;
      this.calculatePrice();
  }

  selectOption(variantName: string, option: string) {
      this.selectedVariant[variantName] = option;
      this.calculatePrice();
  }

  goBack() {
    this.router.navigate(['/home2']);
  }
}
