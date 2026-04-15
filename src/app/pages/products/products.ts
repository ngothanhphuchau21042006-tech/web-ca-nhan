import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { CourseCardComponent } from '../../components/course-card/course-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCardComponent],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class ProductsComponent implements OnInit {
  allProducts: any[] = [];
  filteredProducts: any[] = [];
  brands: string[] = [];

  // Filter state
  searchQuery: string = '';
  selectedBrand: string = '';
  selectedCategory: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortBy: string = 'newest';
  showOnSale: boolean = false;

  // UI state
  isLoading: boolean = true;
  isFilterOpen: boolean = true;
  currentPage: number = 1;
  itemsPerPage: number = 12;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Lấy query params từ URL để lọc ban đầu
    this.route.queryParams.subscribe(params => {
      this.resetFilterState();
      
      if (params['category']) this.selectedCategory = params['category'];
      if (params['brand']) this.selectedBrand = params['brand'];
      if (params['q']) this.searchQuery = params['q'];
      
      this.fetchProducts();
    });
  }


  resetFilterState() {
    this.searchQuery = '';
    this.selectedBrand = '';
    this.selectedCategory = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.sortBy = 'newest';
    this.showOnSale = false;
  }

  fetchProducts() {
    this.isLoading = true;
    this.http.get<any[]>('http://localhost:3000/api/products').subscribe({
      next: (data) => {
        this.allProducts = data;
        this.brands = [...new Set(data.map(p => p.brand).filter(Boolean))];
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Lỗi khi lấy dữ liệu sản phẩm:', error);
        this.isLoading = false;
      }
    });
  }

  applyFilters() {
    let result = [...this.allProducts];

    // Search
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q)
      );
    }

    // Brand
    if (this.selectedBrand) {
      result = result.filter(p => p.brand === this.selectedBrand);
    }

    // Category
    if (this.selectedCategory) {
      result = result.filter(p => (p.category || '').toLowerCase().includes(this.selectedCategory.toLowerCase()));
    }

    // Price range
    if (this.minPrice !== null && this.minPrice > 0) {
      result = result.filter(p => p.price >= this.minPrice!);
    }
    if (this.maxPrice !== null && this.maxPrice > 0) {
      result = result.filter(p => p.price <= this.maxPrice!);
    }

    // On sale
    if (this.showOnSale) {
      result = result.filter(p => p.oldPrice && p.oldPrice > p.price);
    }

    // Sort
    switch (this.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
    }

    this.filteredProducts = result;
    this.currentPage = 1;
  }

  get paginatedProducts(): any[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredProducts.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  resetFilters() {
    this.searchQuery = '';
    this.selectedBrand = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.sortBy = 'newest';
    this.showOnSale = false;
    this.applyFilters();
  }

  get activeFilterCount(): number {
    let count = 0;
    if (this.searchQuery.trim()) count++;
    if (this.selectedBrand) count++;
    if (this.minPrice) count++;
    if (this.maxPrice) count++;
    if (this.showOnSale) count++;
    return count;
  }

  toggleFilter() {
    this.isFilterOpen = !this.isFilterOpen;
  }

  // --- TIỆN ÍCH URL ---
  generateSlug(product: any): string {
    if (!product || !product.title) return '';
    if (product.slug) return product.slug;
    let slug = product.title.toLowerCase();
    
    // Xóa dấu tiếng Việt và ký tự đặc biệt
    slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    slug = slug.replace(/[đĐ]/g, "d");
    slug = slug.replace(/[^a-z0-9\s]/g, "");
    
    // Thay thế khoảng trắng bằng gạch ngang
    slug = slug.trim().replace(/\s+/g, "-");
    
    return slug;
  }

}
