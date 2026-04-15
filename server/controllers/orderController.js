const Order = require('../models/Order');
const User = require('../models/User');
const mailService = require('../services/mailService');

// Create a new order
exports.createOrder = async (req, res) => {
    try {
        const { userId, items, totalAmount, address } = req.body;
        const newOrder = new Order({ userId, items, totalAmount, address });
        await newOrder.save();

        // Gửi email thông báo
        const user = await User.findById(userId);
        if (user && user.email) {
            await mailService.sendOrderEmail(newOrder, user.email);
        }

        res.status(201).json({ message: "Đã đặt hàng thành công!", order: newOrder });
    } catch (error) {
        console.error("Order error:", error);
        res.status(500).json({ error: "Lỗi Server khi đặt hàng" });
    }
};

// Get orders for a specific user
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ orderDate: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi lấy lịch sử đơn hàng" });
    }
};

// Get all orders (Admin)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('userId', 'name email').sort({ orderDate: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: "Lỗi Server" });
    }
};

// Update order status (Admin)
exports.updateOrder = async (req, res) => {
    try {
        const { status } = req.body;
        const orderId = req.params.id;
        
        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ error: "Không tìm thấy đơn hàng" });

        const statusPriority = {
            'pending': 1,
            'shipping': 2,
            'completed': 3,
            'cancelled': 0 // Cancelled can be set from pending only
        };

        // Quy tắc: Chỉ được tiến, không được lùi
        const currentPriority = statusPriority[order.status] || 0;
        const newPriority = statusPriority[status] || 0;

        if (status !== 'cancelled' && newPriority <= currentPriority) {
            return res.status(400).json({ error: "Trạng thái đơn hàng chỉ có thể tiến lên, không thể quay lại." });
        }

        if (status === 'cancelled' && order.status !== 'pending') {
            return res.status(400).json({ error: "Chỉ có thể hủy đơn hàng khi đang ở trạng thái chờ xử lý." });
        }

        order.status = status;
        await order.save();

        // Real-time update via Socket.io
        const io = req.app.get('socketio');
        if (io) {
            const userId = order.userId.toString();
            io.to(userId).emit('orderStatusUpdated', {
                orderId: order._id,
                status: order.status,
                message: `Đơn hàng #${order._id.toString().slice(-8)} của bạn đã chuyển sang trạng thái: ${status}`
            });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi cập nhật trạng thái đơn hàng" });
    }
};

// Delete order (Admin)
exports.deleteOrder = async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.id);
        res.json({ message: "Đã xóa đơn hàng" });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi xóa đơn hàng" });
    }
};

// Cancel order (User)
exports.cancelOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ error: "Không tìm thấy đơn hàng" });
        
        if (order.status !== 'pending') {
            return res.status(400).json({ error: "Chỉ có thể hủy đơn hàng khi đang ở trạng thái chờ xử lý." });
        }

        order.status = 'cancelled';
        await order.save();
        res.json({ message: "Đã hủy đơn hàng thành công", order });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi hủy đơn hàng" });
    }
};

// Rate order (User)
exports.rateOrder = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ error: "Không tìm thấy đơn hàng" });

        if (order.status !== 'completed') {
            return res.status(400).json({ error: "Chỉ có thể đánh giá đơn hàng đã hoàn thành." });
        }

        order.rating = rating;
        order.comment = comment;
        order.reviewDate = new Date();
        await order.save();

        res.json({ message: "Cảm ơn bạn đã đánh giá!", order });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi đánh giá đơn hàng" });
    }
};
