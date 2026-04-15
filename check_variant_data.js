const mongoose = require('mongoose');
const Product = require('./server/models/Product');

async function checkVariantData() {
  await mongoose.connect('mongodb://localhost:27017/my_academy_db');
  
  // Find a product with multiple storages or colors
  const products = await Product.find({ $or: [ { storages: { $exists: true, $not: { $size: 0 } } }, { colors: { $exists: true, $not: { $size: 0 } } } ] }).limit(5);
  
  console.log('--- PRODUCT VARIANT DATA ---');
  products.forEach(p => {
    console.log(`\nProduct: ${p.title}`);
    console.log(`Base Price: ${p.price}`);
    console.log(`Storages: ${JSON.stringify(p.storages)}`);
    console.log(`Colors: ${JSON.stringify(p.colors)}`);
    console.log(`Variants: ${JSON.stringify(p.variants)}`);
    console.log(`Slug: ${p.slug}`);
    console.log(`Img: ${p.img}`);
  });
  
  process.exit(0);
}

checkVariantData();
