import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.scss'
})
export class BlogDetailComponent implements OnInit {
  blog: any;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.fetchBlogDetail(id);
      } else {
        this.router.navigate(['/blog']);
      }
    });
  }

  fetchBlogDetail(id: string) {
    this.http.get<any>(`http://localhost:3000/api/blogs/${id}`).subscribe({
      next: (data) => {
        this.blog = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Lỗi khi tải chi tiết bài viết:', error);
        this.loading = false;
        this.router.navigate(['/blog']);
      }
    });
  }
}
