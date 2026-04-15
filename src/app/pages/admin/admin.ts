import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';
import { AuthService } from '../../services/auth';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin implements OnInit {
  currentTab: string = 'dashboard';
  
  products: any[] = [];
  users: any[] = [];
  orders: any[] = [];
  promotions: any[] = [];
  
  // Stats
  totalRevenue: number = 0;
  newUsersCount: number = 0;
  newOrdersCount: number = 0;

  // Selected for edit
  selectedProduct: any = null;
  selectedUser: any = null;
  selectedPromotion: any = null;

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private orderService: OrderService,
    private titleService: Title
  ) {}

  ngOnInit() {
    this.titleService.setTitle('Quản trị hệ thống | PHSTORE');
    this.refreshAll();
  }

  refreshAll() {
    this.productService.getProducts().subscribe(data => this.products = data);
    this.authService.getUsers().subscribe(data => {
        this.users = data;
        this.newUsersCount = data.length;
    });
    this.productService.getPromotions().subscribe(data => this.promotions = data);
    this.orderService.getAllOrders().subscribe(data => {
        this.orders = data;
        this.newOrdersCount = data.filter(o => o.status === 'pending').length;
        this.totalRevenue = data.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    });
  }

  setTab(tab: string) {
    this.currentTab = tab;
  }

  // Product CRUD
  openProductModal(product: any = null) {
    if (product) {
      this.selectedProduct = { ...product };
      // Đảm bảo các mảng tồn tại
      if (!this.selectedProduct.colors) this.selectedProduct.colors = [];
      if (!this.selectedProduct.storages) this.selectedProduct.storages = [];
      if (!this.selectedProduct.variants) this.selectedProduct.variants = [];
    } else {
      this.selectedProduct = { 
        title: '', 
        price: 0, 
        brand: '', 
        category: '', 
        img: '', 
        description: '',
        colors: [],
        storages: [],
        variants: []
      };
    }
  }

  deleteProduct(id: string) {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.products = this.products.filter(p => p._id !== id);
      });
    }
  }

  // Variant Helpers
  addTag(type: 'colors' | 'storages', input: HTMLInputElement) {
    const value = input.value.trim();
    if (value && this.selectedProduct[type]) {
      if (!this.selectedProduct[type].includes(value)) {
        this.selectedProduct[type].push(value);
      }
      input.value = '';
    }
  }

  removeTag(type: 'colors' | 'storages', value: string) {
    this.selectedProduct[type] = this.selectedProduct[type].filter((t: string) => t !== value);
  }

  addVariant() {
    if (!this.selectedProduct.variants) this.selectedProduct.variants = [];
    this.selectedProduct.variants.push({ name: '', options: [] });
  }

  removeVariant(index: number) {
    this.selectedProduct.variants.splice(index, 1);
  }

  addVariantOption(variantIndex: number, input: HTMLInputElement) {
    const value = input.value.trim();
    if (value) {
      if (!this.selectedProduct.variants[variantIndex].options) {
        this.selectedProduct.variants[variantIndex].options = [];
      }
      this.selectedProduct.variants[variantIndex].options.push(value);
      input.value = '';
    }
  }

  removeVariantOption(variantIndex: number, optionIndex: number) {
    this.selectedProduct.variants[variantIndex].options.splice(optionIndex, 1);
  }



  // Status progression check for UI
  isStatusDisabled(currentStatus: string, targetStatus: string): boolean {
    const statusPriority: any = {
        'pending': 1,
        'shipping': 2,
        'completed': 3,
        'cancelled': 0
    };

    const current = statusPriority[currentStatus] || 0;
    const target = statusPriority[targetStatus] || 0;

    if (targetStatus === 'cancelled') {
        return currentStatus !== 'pending';
    }

    return target < current;
  }

  saveProduct(product: any) {
    if (product._id) {
        this.productService.updateProduct(product._id, product).subscribe(() => {
            alert('Cập nhật sản phẩm thành công!');
            this.refreshAll();
            this.selectedProduct = null;
        });
    } else {
        this.productService.addProduct(product).subscribe(() => {
            alert('Thêm sản phẩm mới thành công!');
            this.refreshAll();
            this.selectedProduct = null;
        });
    }
  }

  // Order Management
  updateOrderStatus(orderId: string, status: string) {
    this.orderService.updateOrderStatus(orderId, status).subscribe({
        next: () => {
            alert('Cập nhật trạng thái thành công!');
            this.refreshAll();
        },
        error: (err) => {
            alert(err.error?.error || 'Lỗi khi cập nhật trạng thái');
            this.refreshAll(); // Hoàn tác lựa chọn trên UI
        }
    });
  }

  deleteOrder(id: string) {
     if (confirm('Xóa đơn hàng này?')) {
        this.orderService.deleteOrder(id).subscribe(() => this.refreshAll());
     }
  }

  // User Management
  deleteUser(id: string) {
    if (confirm('Xóa người dùng này?')) {
      this.authService.deleteUser(id).subscribe(() => {
        this.users = this.users.filter(u => u._id !== id);
      });
    }
  }

  saveUser(user: any) {
    if (user._id) {
      this.authService.adminUpdateUser(user._id, user).subscribe(() => {
        alert('Cập nhật người dùng thành công!');
        this.refreshAll();
        this.selectedUser = null;
      });
    }
  }

  // Promotion CRUD
  deletePromotion(id: string) {
    if (confirm('Xóa khuyến mãi này?')) {
      this.productService.deletePromotion(id).subscribe(() => this.refreshAll());
    }
  }

  savePromotion(promo: any) {
    if (promo._id) {
      this.productService.updatePromotion(promo._id, promo).subscribe(() => {
        alert('Cập nhật khuyến mãi thành công!');
        this.refreshAll();
        this.selectedPromotion = null;
      });
    } else {
      this.productService.addPromotion(promo).subscribe(() => {
        alert('Thêm khuyến mãi thành công!');
        this.refreshAll();
        this.selectedPromotion = null;
      });
    }
  }
}

