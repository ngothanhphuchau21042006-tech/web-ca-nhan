const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    soldCount: { type: Number, default: 0 },
    category: { type: String, default: 'Promotion' },
    views: { type: Number, default: 0 },
    img: { type: String },
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Promotion', promotionSchema);
