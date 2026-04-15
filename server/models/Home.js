const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
    // Cấu hình tiêu đề màn hình chính (Hero Section)
    heroTitle: { 
        type: String, 
        required: true,
        default: 'Chào mừng đến với MyAcademy'
    },
    heroSubtitle: { 
        type: String, 
        default: 'Nơi khởi nguồn đam mê công nghệ'
    },
    
    // Cấu hình SEO cho trang chủ
    seoTitle: { 
        type: String, 
        default: 'MyAcademy - Trang chủ'
    },
    seoDescription: { 
        type: String, 
        default: 'Nền tảng mua sắm thiết bị công nghệ hàng đầu'
    },

    // Quản lý hiển thị các section (bật/tắt)
    showPromotions: { 
        type: Boolean, 
        default: true 
    },
    showBanners: { 
        type: Boolean, 
        default: true 
    },
    showBlogs: { 
        type: Boolean, 
        default: true 
    },
    showBrands: { 
        type: Boolean, 
        default: true 
    },
    showFeedbacks: { 
        type: Boolean, 
        default: true 
    },

    // Thông tin liên hệ footer hoặc global
    contactEmail: {
        type: String,
        default: 'contact@myacademy.com'
    },
    contactPhone: {
        type: String,
        default: '0988888888'
    },

    created_at: { 
        type: Date, 
        default: Date.now 
    },
    updated_at: { 
        type: Date, 
        default: Date.now 
    }
});

// Cập nhật updated_at mỗi khi save
/*
homeSchema.pre('save', function(next) {
    this.updated_at = Date.now();
    next();
});
*/

module.exports = mongoose.model('Home', homeSchema);
