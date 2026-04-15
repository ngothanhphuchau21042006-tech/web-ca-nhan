const mongoose = require('mongoose');
const Product = require('./server/models/Product');

async function checkAllSlugs() {
  await mongoose.connect('mongodb://localhost:27017/my_academy_db');
  const products = await Product.find({}, 'title slug _id');
  products.forEach(p => {
    if (p.slug && p.slug.includes('-69cb')) {
        console.log(`FOUND: ${p.title} | SLUG: ${p.slug} `);
    }
  });
  process.exit(0);
}

checkAllSlugs();
