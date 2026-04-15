import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AuthService } from '../../services/auth';
import { OrderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SocketService } from '../../services/socket.service';
import { CartService } from '../../services/cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  user: any = null;
  orders: any[] = [];
  activeTab: string = 'personal';
  isEditing: boolean = false;
  editData: any = {};
  selectedOrder: any = null;
  
  // Rating state
  showRatingModal: boolean = false;
  ratingOrder: any = null;
  ratingValue: number = 5;
  ratingComment: string = '';

  constructor(
    private authService: AuthService, 
    private orderService: OrderService,
    private socketService: SocketService,
    private cartService: CartService,
    private router: Router,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Trang cá nhân | PHSTORE');
    this.user = this.authService.getUser();
    if (this.user) {
      this.editData = { ...this.user };
      if (this.user.id) {
        // Tham gia phòng thông báo
        this.socketService.joinRoom(this.user.id);

        // Lắng nghe cập nhật đơn hàng
        this.socketService.onOrderStatusUpdated().subscribe(data => {
            console.log('Real-time update:', data);
            // Cập nhật lại danh sách đơn hàng mà không cần reload
            this.orderService.getUserOrders(this.user.id).subscribe(orders => {
                this.orders = orders;
                if (this.selectedOrder && this.selectedOrder._id === data.orderId) {
                    this.selectedOrder = this.orders.find(o => o._id === data.orderId);
                }
            });
            alert(data.message);
        });

        this.orderService.getUserOrders(this.user.id).subscribe({
          next: (data) => {
            this.orders = data;
          },
          error: (err) => {
            console.error('Error fetching orders:', err);
          }
        });
      }
    }
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (this.isEditing) {
      this.editData = { ...this.user };
    }
  }

  onSave() {
    if (this.user.id) {
      this.authService.updateUserInfo(this.user.id, this.editData).subscribe({
        next: (res) => {
          this.user = this.authService.getUser();
          this.isEditing = false;
          alert('Cập nhật thành công!');
        },
        error: (err) => {
          console.error('Update error', err);
          alert('Cập nhật thất bại!');
        }
      });
    }
  }

  onCancelOrder(orderId: string) {
    if (confirm('Bạn có chắc chắn muốn hủy đơn hàng này không?')) {
      this.orderService.cancelOrder(orderId).subscribe({
        next: (res) => {
          alert('Đã hủy đơn hàng thành công!');
          this.refreshOrders();
        },
        error: (err) => {
          alert('Không thể hủy đơn hàng: ' + (err.error.error || 'Lỗi hệ thống'));
        }
      });
    }
  }

  openRatingModal(order: any) {
    this.ratingOrder = order;
    this.ratingValue = order.rating || 5;
    this.ratingComment = order.comment || '';
    this.showRatingModal = true;
  }

  submitRating() {
    if (!this.ratingOrder) return;
    
    this.orderService.rateOrder(this.ratingOrder._id, this.ratingValue, this.ratingComment).subscribe({
      next: (res) => {
        alert('Cảm ơn bạn đã đánh giá!');
        this.showRatingModal = false;
        this.refreshOrders();
      },
      error: (err) => {
        alert('Lỗi khi đánh giá: ' + (err.error.error || 'Lỗi hệ thống'));
      }
    });
  }

  onRepurchase(order: any) {
    if (confirm('Thêm tất cả sản phẩm từ đơn hàng này vào giỏ hàng?')) {
      order.items.forEach((item: any) => {
        // Build product object for cart
        const product = {
          _id: item.productId,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          img: item.img || 'https://images.unsplash.com/photo-1592890288564-76628a30a657?q=80&w=200&auto=format&fit=crop'
        };
        // Add to cart one by one
        for(let i=0; i < item.quantity; i++) {
           this.cartService.addToCart(product);
        }
      });
      alert('Đã thêm sản phẩm vào giỏ hàng!');
      this.router.navigate(['/cart']);
    }
  }

  private refreshOrders() {
    if (this.user?.id) {
       this.orderService.getUserOrders(this.user.id).subscribe(orders => {
          this.orders = orders;
       });
    }
  }
}


