import { Component, OnInit, OnDestroy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-home2',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home2.html',
  styleUrl: './home2.scss'
})
export class Home2 implements OnInit, OnDestroy {
  // 1. Khai báo các đường dẫn và biến cơ bản
  private apiUrl = 'http://localhost:3000/api';
  currentSlide = 0;
  slideInterval: any;
  showChat = false;
  userInput = '';

  // Danh sách tin nhắn chat mẫu
  chatMessages = [
    { role: 'ai', text: 'Chào bạn! Tôi là AI Assistant. Tôi có thể giúp gì cho bạn? 🤖' }
  ];

  // Đối tượng chứa toàn bộ dữ liệu hiển thị trên trang chủ
  dataHome: any = {
    bestSellers: [],    // Danh sách sản phẩm bán chạy
    newProducts: [],    // Danh sách sản phẩm mới
    promotion: [],  // Danh sách khuyến mãi
    banner: [],     // Danh sách ảnh quảng cáo
    blog: [],        // Danh sách bài viết
    brand: [],       // Danh sách thương hiệu
    feedback: []     // Danh sách phản hồi
  };

  // Category Tabs
  activeCategory: string = 'Điện Thoại';
  categories: any[] = [
    { name: 'Điện Thoại', slug: 'dien-thoai' },
    { name: 'Apple', slug: 'apple' },
    { name: 'Laptop', slug: 'laptop' },
    { name: 'Phụ Kiện', slug: 'phu-kien' },
    { name: 'Đồng Hồ', slug: 'dong-ho' },
    { name: 'PC, Máy in', slug: 'pc-may-in' }
  ];

  categoryProducts: any[] = [];
  allProductsInHome: any[] = []; // Tất cả sản phẩm ở cuối trang

  constructor(
    private cartService: CartService,
    private http: HttpClient,
    private titleService: Title
  ) { }

  // Hàm chạy ngay khi vừa mở trang
  ngOnInit() {
    this.titleService.setTitle('Trang chủ | Visionary Tech PHSTORE');
    this.startSlider();   // Bắt đầu chạy quảng cáo tự động
    this.fetchHomeData(); // Lấy dữ liệu từ máy chủ (Server)
    this.fetchProductsByCategory('Điện Thoại'); // Lấy sản phẩm theo danh mục mặc định
  }

  // Hàm dọn dẹp khi rời khỏi trang
  ngOnDestroy() {
    this.stopSlider(); // Dừng chạy quảng cáo để tránh tốn tài nguyên
  }

  // --- PHẦN 1: LẤY DỮ LIỆU TỪ SERVER (TỐI ƯU SIÊU TỐC VỚI CACHE) ---
  fetchHomeData() {
    // A. LẤY DỮ LIỆU TỪ BỘ NHỚ TẠM (CACHE) - Hiện ra ngay trong 0.1 giây
    const cachedData = localStorage.getItem('home_data_cache');
    if (cachedData) {
      console.log('⚡ Đang dùng dữ liệu từ bộ nhớ tạm để load nhanh...');
      this.processData(JSON.parse(cachedData));
    }

    // B. GỌI SERVER LẤY DỮ LIỆU MỚI NHẤT
    this.http.get<any>(`${this.apiUrl}/home`).subscribe((res) => {
      console.log('✅ Đã nhận dữ liệu mới nhất từ Server');
      // Lưu vào bộ nhớ tạm cho lần sau
      localStorage.setItem('home_data_cache', JSON.stringify(res));
      // Cập nhật lên màn hình
      this.processData(res);
    });
  }

  // Hàm xử lý và hiển thị dữ liệu (Dùng chung cho cả Cache và API)
  processData(data: any) {
    if (!data) return;

    if (data.bestSellers) {
      this.dataHome.bestSellers = data.bestSellers.map((item: any) => ({
        ...item,
        title: `🔥 ${item.title}`,
        image: item.image || item.img
      })).slice(0, 8);
    }

    if (data.newProducts) {
      this.dataHome.newProducts = data.newProducts.map((item: any) => ({
        ...item,
        title: `✨ ${item.title}`,
        image: item.image || item.img
      })).slice(0, 8);
    }

    // 2. Xử lý Khuyến mãi
    if (data.promotions) {
      this.dataHome.promotion = data.promotions
        .map((item: any) => ({
          ...item,
          image: item.image || item.img,
          title: `🎁 ${item.title}`
        }))
        .slice(0, 8);
    }

    // 4. Các thương hiệu và đánh giá
    if (data.banners) this.dataHome.banner = data.banners;
    if (data.blogs) this.dataHome.blog = data.blogs;
    if (data.brands) this.dataHome.brand = data.brands;
    if (data.feedbacks) this.dataHome.feedback = data.feedbacks;

    // 5. Gom tất cả để hiện ở dưới cùng
    const rawAll = [...(data.bestSellers || []), ...(data.newProducts || []), ...(data.promotion || [])];
    this.allProductsInHome = Array.from(new Set(rawAll.map(p => p._id)))
      .map(id => rawAll.find(p => p._id === id))
      .map(p => ({
        ...p,
        image: p.img || p.image
      })).slice(0, 20);
  }

  // --- PHÀN 4: LẤY SẢN PHẨM THEO DANH MỤC (TABS) ---
  fetchProductsByCategory(category: string) {
    this.activeCategory = category;
    this.http.get<any[]>(`${this.apiUrl}/products?category=${category}`).subscribe({
      next: (res) => {
        this.categoryProducts = res.map(item => ({
          ...item,
          image: item.img || item.image
        })).slice(0, 10); // Lấy tối đa 10 sản phẩm cho tab này
      },
      error: (err) => {
        console.error("Lỗi khi lấy sản phẩm theo danh mục:", err);
        this.categoryProducts = [];
      }
    });
  }

  getActiveCategorySlug(): string {
    const found = this.categories.find(c => c.name === this.activeCategory);
    return found ? found.slug : 'all';
  }

  // --- PHẦN 2: GIỎ HÀNG VÀ CHAT AI ---
  addToCart(product: any, event: Event) {
    event.stopPropagation(); // Ngăn việc bấm vào thẻ con làm ảnh hưởng thẻ cha
    this.cartService.addToCart(product);
    alert(`Đã thêm "${product.title}" vào giỏ hàng thành công!`);
  }

  toggleChat() {
    this.showChat = !this.showChat; // Đảo ngược trạng thái hiện/ẩn khung chat
  }

  sendMessage() {
    if (this.userInput.trim() === '') return; // Không gửi tin nhắn trống

    // Thêm tin nhắn của người dùng vào danh sách
    this.chatMessages.push({ role: 'user', text: this.userInput });

    // Gửi tin nhắn lên Server AI
    this.http.post<any>(`${this.apiUrl}/ai/ask`, { message: this.userInput }).subscribe({
      next: (res) => {
        this.chatMessages.push({ role: 'ai', text: res.reply }); // Thêm câu trả lời của AI
      },
      error: () => {
        this.chatMessages.push({ role: 'ai', text: 'Xin lỗi, tôi đang gặp chút trục trặc. Thử lại sau nhé!' });
      }
    });

    this.userInput = ''; // Xóa trắng ô nhập liệu sau khi gửi
  }

  // --- PHẦN 3: LOGIC CHẠY BANNER (SLIDER) ---
  startSlider() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000); // 4 giây đổi ảnh 1 lần
  }

  stopSlider() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  nextSlide() {
    // Chuyển sang ảnh tiếp theo, nếu hết ảnh thì quay về ảnh đầu (0)
    this.currentSlide = (this.currentSlide + 1) % this.dataHome.banner.length;
  }

  prevSlide() {
    // Quay lại ảnh trước đó
    this.currentSlide = (this.currentSlide - 1 + this.dataHome.banner.length) % this.dataHome.banner.length;
  }

  setSlide(index: number) {
    this.currentSlide = index; // Nhảy đến ảnh được chọn
    this.stopSlider();         // Tạm dừng tự động để khách xem ảnh đã chọn
    this.startSlider();        // Chạy lại tự động
  }

  // --- PHẦN 4: TIỆN ÍCH URL ---
  generateSlug(product: any): string {
    if (!product || !product.title) return '';
    
    // Nếu sản phẩm đã có slug từ DB thì dùng luôn
    if (product.slug) return product.slug;

    let slug = product.title.toLowerCase();
    
    // Xóa dấu tiếng Việt và ký tự đặc biệt
    slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    slug = slug.replace(/[đĐ]/g, "d");
    slug = slug.replace(/[^a-z0-9\s]/g, "");
    
    // Thay thế khoảng trắng bằng gạch ngang
    slug = slug.trim().replace(/\s+/g, "-");
    
    return slug;
  }

}
