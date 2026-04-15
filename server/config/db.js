const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const MONGO_URI = 'mongodb://localhost:27017/my_academy_db';
        await mongoose.connect(MONGO_URI);
        console.log("🛠️ Cấu hình MongoDB Database đã sẵn sàng.");
    } catch (err) {
        console.error("❌ Lỗi cấu hình Database:", err);
        process.exit(1);
    }
};

module.exports = connectDB;
