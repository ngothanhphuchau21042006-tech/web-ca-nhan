const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number }, // Thêm trường giá cũ để hiển thị giảm giá
    soldCount: { type: Number, default: 0 },
    category: { type: String, default: 'Uncategorized' },
    description: { type: String, default: 'Sản phẩm công nghệ cao cấp, chính hãng với hiệu năng vượt trội.' }, // Thêm mô tả chi tiết
    views: { type: Number, default: 0 },
    img: { type: String },
    slug: { type: String, unique: true }, // Slug không trùng lặp (e.g. "iphone-15-pro-max")
    colors: [{ type: String }], // Danh sách màu sắc (Vàng, Bạc, Đen...)
    storages: [{ type: String }], // Danh sách dung lượng (128GB, 256GB...)
    variants: [{ 
        name: { type: String }, // Tên biến thể (e.g., "Loại hàng")
        options: [{ type: String }] // Các tùy chọn (e.g., "VNP/A", "Xách tay")
    }],
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
