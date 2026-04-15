import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCardComponent } from '../course-card/course-card';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss'
})
export class CourseListComponent {
  @Input() title: string = ''; // Tiêu đề danh mục (Mới, Miễn phí...)
  @Input() items: any[] = []; // Mảng dữ liệu tương ứng
}
