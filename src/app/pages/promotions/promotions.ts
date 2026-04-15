import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { CourseListComponent } from '../../components/course-list/course-list';

@Component({
  selector: 'app-promotions',
  standalone: true,
  imports: [CommonModule, CourseListComponent],
  templateUrl: './promotions.html',
  styleUrl: './promotions.scss'
})
export class PromotionsComponent implements OnInit {
  saleItems: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/api/promotions').subscribe({
      next: (data) => {
        this.saleItems = data;
      },
      error: (error) => {
        console.error('Lỗi khi lấy dữ liệu khuyến mãi từ Node.js API:', error);
      }
    });
  }
}
