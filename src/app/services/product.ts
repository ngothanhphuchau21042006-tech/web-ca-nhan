import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // Lấy tất cả sản phẩm
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/products`);
  }

  // Lấy tất cả khuyến mãi
  getPromotions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/promotions`);
  }

  // Lấy chi tiết sản phẩm theo ID
  getProductById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/${id}`);
  }

  /**
   * GỘP API: Chỉ gọi duy nhất 1 Request lên Server để lấy toàn bộ dữ liệu trang chủ.
   * Đây là cách làm chuyên nghiệp nhất để tối ưu tốc độ ứng dụng.
   */
  getHomeData(): Observable<{ products: any[], promotions: any[] }> {
    return this.http.get<{ products: any[], promotions: any[] }>(`${this.apiUrl}/products/home-data`);
  }

  // CRUD for Products
  addProduct(product: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/products`, product);
  }

  updateProduct(id: string, product: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/products/${id}`, product);
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/products/${id}`);
  }

  // CRUD for Promotions
  addPromotion(promotion: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/promotions`, promotion);
  }

  updatePromotion(id: string, promotion: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/promotions/${id}`, promotion);
  }

  deletePromotion(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/promotions/${id}`);
  }
}

