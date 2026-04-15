const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String, default: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop' }, // Thêm ảnh đại diện
    phone: { type: String }, // Thêm số điện thoại
    address: { type: String, default: 'TP. Hồ Chí Minh' }, // Thêm địa chỉ
    age: { type: Number },
    role: { type: String, default: 'user' }, // user, admin
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
