const mongoose = require('mongoose');
const Product = require('./server/models/Product');
const Promotion = require('./server/models/Promotion');
const Banner = require('./server/models/Banner');
const Blog = require('./server/models/Blog');
const seedDatabase = require('./server/seeders/seeder');

const MONGO_URI = 'mongodb://localhost:27017/my_academy_db';

async function resetAndSeed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to DB...");
        
        await Product.deleteMany({});
        await Promotion.deleteMany({});
        await Banner.deleteMany({});
        await Blog.deleteMany({});
        console.log("Cleared old data.");
        
        await seedDatabase();
        console.log("Re-seeded with new fields (soldCount).");
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

resetAndSeed();
