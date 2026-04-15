const mongoose = require('mongoose');
const Product = require('./server/models/Product');

async function checkSpecificSlug() {
  await mongoose.connect('mongodb://localhost:27017/my_academy_db');
  // Check for the exact ID from the user's request
  const products = await Product.find({ slug: /69cb869ea011ef76cac0fbd7/ });
  console.log(`Found ${products.length} products with that ID in slug`);
  products.forEach(p => console.log(`ID: ${p._id} | Slug: ${p.slug}`));
  process.exit(0);
}

checkSpecificSlug();
