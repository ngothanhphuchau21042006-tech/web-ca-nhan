const express = require('express');
const cors = require('cors');

const connectDB = require('./server/config/db');
const seedDatabase = require('./server/seeders/seeder');

const promotionRoutes = require('./server/routes/promotionRoutes');
const productRoutes = require('./server/routes/productRoutes');
const bannerRoutes = require('./server/routes/bannerRoutes');
const blogRoutes = require('./server/routes/blogRoutes');
const aiRoutes = require('./server/routes/aiRoutes');
const userRoutes = require('./server/routes/userRoutes');
const orderRoutes = require('./server/routes/orderRoutes');
const categoryRoutes = require('./server/routes/categoryRoutes');
const homeRoutes = require('./server/routes/homeRoutes');

const http = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = 3000;
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

// Lưu socketio vào app để controller có thể dùng
app.set('socketio', io);

// Sử dụng Middleware CORS và JSON
app.use(cors());
app.use(express.json());

// Kết nối cơ sở dữ liệu và khởi tạo dữ liệu mẫu
connectDB().then(() => {
    seedDatabase();
});

// Định tuyến API
app.use('/api/promotions', promotionRoutes);
app.use('/api/products', productRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/home', homeRoutes);

// Socket logic
io.on('connection', (socket) => {
    console.log('User connected to socket:', socket.id);
    
    socket.on('join', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined their notification room`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Chạy server
server.listen(PORT, () => {
    console.log(`🚀 API Server đang chạy tại http://localhost:${PORT}`);
    console.log(`📡 Mở http://localhost:${PORT}/api/promotions để kiểm tra API.`);
});
