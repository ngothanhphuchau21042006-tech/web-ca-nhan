const mongoose = require('mongoose');
const Product = require('./server/models/Product');
const Promotion = require('./server/models/Promotion');

const MONGO_URI = 'mongodb://localhost:27017/my_academy_db';

async function checkDB() {
    try {
        await mongoose.connect(MONGO_URI);
        const products = await Product.find().limit(3);
        const promotions = await Promotion.find().limit(3);
        
        console.log('--- PRODUCTS ---');
        products.forEach(p => console.log(`${p.title} | Cat: ${p.category} | Sold: ${p.soldCount}`));
        
        console.log('--- PROMOTIONS ---');
        promotions.forEach(p => console.log(`${p.title} | Cat: ${p.category} | Sold: ${p.soldCount}`));
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkDB();
