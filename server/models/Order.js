const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            title: String,
            price: Number,
            quantity: { type: Number, default: 1 },
            img: String
        }
    ],
    totalAmount: { type: Number, required: true },
    address: { type: String, required: true },
    status: { type: String, default: 'pending' }, // pending, shipping, completed, cancelled
    orderDate: { type: Date, default: Date.now },
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String },
    reviewDate: { type: Date }
});

module.exports = mongoose.model('Order', orderSchema);
