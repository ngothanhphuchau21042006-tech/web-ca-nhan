import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl = 'http://localhost:3000/api/orders';

  constructor(private http: HttpClient) {}

  getUserOrders(userId: string) {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`);
  }

  getAllOrders() {
    return this.http.get<any[]>(this.apiUrl);
  }

  updateOrderStatus(orderId: string, status: string) {
    return this.http.put<any>(`${this.apiUrl}/${orderId}`, { status });
  }

  createOrder(orderData: any) {
    return this.http.post<any>(this.apiUrl, orderData);
  }

  deleteOrder(orderId: string) {
    return this.http.delete<any>(`${this.apiUrl}/${orderId}`);
  }

  cancelOrder(orderId: string) {
    return this.http.post<any>(`${this.apiUrl}/${orderId}/cancel`, {});
  }

  rateOrder(orderId: string, rating: number, comment: string) {
    return this.http.post<any>(`${this.apiUrl}/${orderId}/rate`, { rating, comment });
  }
}

