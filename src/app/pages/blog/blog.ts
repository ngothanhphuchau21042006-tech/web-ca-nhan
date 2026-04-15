import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class BlogComponent implements OnInit {
  blogs: any[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/api/blogs').subscribe({
      next: (data) => {
        this.blogs = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Lỗi khi tải danh sách bài viết', error);
        this.loading = false;
      }
    });
  }
}
