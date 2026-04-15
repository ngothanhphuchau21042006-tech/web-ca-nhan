const mongoose = require('mongoose');
const Product = require('./server/models/Product');

async function checkProduct() {
  await mongoose.connect('mongodb://localhost:27017/my_academy_db');
  const p = await Product.findOne({ title: /Asus ROG/i });
  if (p) {
    console.log('--- PRODUCT INFO ---');
    console.log('Title: ' + p.title);
    console.log('Slug: ' + p.slug);
    console.log('ID: ' + p._id);
  } else {
      console.log('Product not found');
  }
  process.exit(0);
}

checkProduct();
