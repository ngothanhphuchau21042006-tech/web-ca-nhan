import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CartService } from '../../services/cart';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent implements OnInit {
  menuName: string = '';
  isLoggedIn: boolean = false;
  user: any = null;
  cartCount: number = 0;
  
  // Hiển thị danh mục khi hover
  showCategoriesDropdown: boolean = false;
  categoriesList = [
    { name: 'Điện Thoại', slug: 'dien-thoai' },
    { name: 'Apple', slug: 'apple' },
    { name: 'Laptop', slug: 'laptop' },
    { name: 'Phụ Kiện', slug: 'phu-kien' },
    { name: 'Đồng Hồ', slug: 'dong-ho' },
    { name: 'PC, Máy in', slug: 'pc-may-in' }
  ];


  searchTerm: string = '';

  constructor(
    private router: Router, 
    private authService: AuthService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    this.authService.user$.subscribe(user => {
      this.user = user;
    });

    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getTotalItems();
    });
  }

  onSearch() {
    if (this.searchTerm.trim()) {
      // Lưu lại lịch sử tìm kiếm vào localStorage (Session box)
      let history = JSON.parse(localStorage.getItem('search_history') || '[]');
      if (!history.includes(this.searchTerm)) {
        history.unshift(this.searchTerm);
        localStorage.setItem('search_history', JSON.stringify(history.slice(0, 10)));
      }

      this.router.navigate(['/products'], { queryParams: { q: this.searchTerm } });
      this.searchTerm = '';
    }
  }

  showName(name: string) {

    this.menuName = name;
  }

  clearName() {
    this.menuName = '';
  }

  toggleDropdown(show: boolean) {
    this.showCategoriesDropdown = show;
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}


