const mongoose = require('mongoose');
const Product = require('./server/models/Product');

const slugify = (text) => {
    if (!text) return "";
    // Xóa tiền tố 🔥, ✨, 🎁 nếu có (do frontend thêm vào title)
    let cleanText = text.replace(/^[🔥✨🎁]\s*/, "");
    
    return cleanText.toString().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") 
        .replace(/[đĐ]/g, "d")
        .replace(/[^a-z0-9\s]/g, "") 
        .replace(/\s+/g, "-") 
        .replace(/-+/g, "-") 
        .trim();
};

async function updateSlugs() {
    try {
        await mongoose.connect('mongodb://localhost:27017/my_academy_db');
        console.log('Connected to MongoDB');

        const products = await Product.find({});
        console.log(`Found ${products.length} products`);

        for (let p of products) {
            const oldSlug = p.slug;
            const newSlug = slugify(p.title);
            
            p.slug = newSlug;
            await p.save();
            console.log(`Title: ${p.title} | Old Slug: ${oldSlug} | New Slug: ${newSlug}`);
        }

        console.log('Update finished');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

updateSlugs();
