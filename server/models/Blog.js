const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String },
    image: { type: String, required: true },
    author: { type: String, default: 'Admin' },
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Blog', blogSchema);
