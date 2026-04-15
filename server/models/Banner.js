const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    badge: { type: String, required: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    image: { type: String, required: true },
    link: { type: String, default: '/products' },
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Banner', bannerSchema);
