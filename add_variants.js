const mongoose = require('mongoose');
const Product = require('./server/models/Product'); // Ensure correct path based on cwd

mongoose.connect('mongodb://127.0.0.1:27017/my_academy_db')
    .then(async () => {
        console.log("Connected to MongoDB.");
        let updatedCount = 0;
        const products = await Product.find();

        for (let p of products) {
            let needsUpdate = false;

            if (!p.colors || p.colors.length === 0) {
                p.colors = ['Đen', 'Bạc', 'Xanh lam'];
                needsUpdate = true;
            }

            if (!p.storages || p.storages.length === 0) {
                // Determine storages based on category maybe, or just general
                p.storages = ['128GB', '256GB', '512GB'];
                needsUpdate = true;
            }

            if (!p.variants || p.variants.length === 0) {
                p.variants = [
                    { name: 'Tình trạng', options: ['Mới 100%', 'Likenew 99%'] }
                ];
                needsUpdate = true;
            }

            if (needsUpdate) {
                await p.save();
                updatedCount++;
            }
        }

        console.log(`Updated ${updatedCount} products with missing variants.`);
        process.exit(0);
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });
