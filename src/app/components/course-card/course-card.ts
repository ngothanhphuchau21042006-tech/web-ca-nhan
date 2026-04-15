import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss'
})
export class CourseCardComponent {
  @Input() data: any; 

  constructor(private cartService: CartService) {}

  addCart() {
    this.cartService.addToCart(this.data);
    alert(`Đã thêm ${this.data.title} vào giỏ hàng!`);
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

}
