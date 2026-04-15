const mongoose = require('mongoose');
const Product = require('./server/models/Product');

async function updateImagesAndVariants() {
    try {
        await mongoose.connect('mongodb://localhost:27017/my_academy_db');
        console.log('Connected to MongoDB');

        const updates = [
            {
                search: /iPhone 15 Pro/i,
                data: {
                    img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1200&auto=format&fit=crop',
                    colors: ["Titan tự nhiên", "Titan xanh", "Titan đen", "Titan trắng"],
                    storages: ["128GB", "256GB", "512GB", "1TB"],
                    price: 28990000
                }
            },
            {
                search: /MacBook Pro M3/i,
                data: {
                    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
                    colors: ["Space Black", "Silver"],
                    storages: ["16GB RAM | 512GB SSD", "32GB RAM | 1TB SSD", "64GB RAM | 2TB SSD"],
                    price: 54990000
                }
            },
            {
                search: /iPad Air M2/i,
                data: {
                    img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1200&auto=format&fit=crop',
                    colors: ["Blue", "Purple", "Starlight", "Space Gray"],
                    storages: ["128GB", "256GB", "512GB"],
                    price: 16900000
                }
            },
            {
                search: /Apple Watch Series 9/i,
                data: {
                    img: 'https://images.unsplash.com/photo-1544117518-e796329d4b4a?q=80&w=1200&auto=format&fit=crop',
                    colors: ["Midnight", "Starlight", "Silver", "Red"],
                    variants: [
                      { name: 'Kích thước', options: ["41mm", "45mm"] },
                      { name: 'Kết nối', options: ["GPS", "GPS + Cellular"] }
                    ],
                    price: 10490000
                }
            },
            {
                search: /Asus ROG Phone 8/i,
                data: {
                    img: 'https://images.unsplash.com/photo-1610067304523-7a099b457310?q=80&w=1200&auto=format&fit=crop',
                    colors: ["Phantom Black", "Rebel Grey"],
                    storages: ["256GB", "512GB", "1TB"],
                    price: 24990000
                }
            }
        ];

        for (let update of updates) {
            const product = await Product.findOne({ title: update.search });
            if (product) {
                Object.assign(product, update.data);
                await product.save();
                console.log(`✅ Updated: ${product.title}`);
            } else {
                console.log(`❌ Not found: ${update.search}`);
            }
        }

        console.log('Update finished');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

updateImagesAndVariants();
