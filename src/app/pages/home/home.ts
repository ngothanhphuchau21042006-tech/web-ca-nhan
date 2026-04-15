import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { CourseListComponent } from '../../components/course-list/course-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CourseListComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  products: any[] = [];
  newArrivals: any[] = [];
  saleItems: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/api/products').subscribe({
      next: (data) => {
        this.products = data;
        
        // Lọc sản phẩm mới (không có oldPrice)
        this.newArrivals = this.products.filter(p => !p.oldPrice);
        
        // Lọc sản phẩm đang giảm giá (luôn có oldPrice)
        this.saleItems = this.products.filter(p => p.oldPrice);

        // Lưu ý: Nếu database của MongoDB cho trang home chưa đủ cả 2 loại (giảm giá và không giảm), 
        // bạn có thể gọi thêm http://localhost:3000/api/promotions rồi gộp vào, 
        // nhưng hiện tại dựa vào oldPrice của collection products là đủ cho logic này.
      },
      error: (error) => {
        console.error('Lỗi khi lấy dữ liệu trang chủ từ API MongoDB:', error);
      }
    });
  }
}
