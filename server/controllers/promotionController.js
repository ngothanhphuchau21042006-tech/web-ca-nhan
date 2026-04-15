const Promotion = require('../models/Promotion');

exports.getPromotions = async (req, res) => {
    try {
        const promotions = await Promotion.find().sort({ created_at: -1 });
        res.status(200).json(promotions);
    } catch (error) {
        console.error("Lỗi khi truy vấn Database:", error);
        res.status(500).json({
            error: "Không kết nối được vào MongoDB. Hãy chắc chắn bạn đã chạy server MongoDB."
        });
    }
};

exports.updatePromotion = async (req, res) => {
    try {
        const promotion = await Promotion.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!promotion) return res.status(404).json({ message: "Không tìm thấy khuyến mãi" });
        res.status(200).json(promotion);
    } catch (error) {
        res.status(400).json({ error: "Lỗi khi cập nhật khuyến mãi" });
    }
};

exports.deletePromotion = async (req, res) => {
    try {
        const promotion = await Promotion.findByIdAndDelete(req.params.id);
        if (!promotion) return res.status(404).json({ message: "Không tìm thấy khuyến mãi" });
        res.status(200).json({ message: "Đã xóa khuyến mãi thành công" });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi xóa khuyến mãi" });
    }
};
exports.createPromotion = async (req, res) => {
    try {
        const promotion = new Promotion({
            title: req.body.title,
            brand: req.body.brand,
            price: req.body.price,
            oldPrice: req.body.oldPrice,
            img: req.body.img
        });
        const newPromotion = await promotion.save();
        res.status(201).json(newPromotion);
    } catch (error) {
        console.error("Lỗi khi tạo khuyến mãi:", error);
        res.status(400).json({ error: "Lỗi định dạng dữ liệu khuyến mãi" });
    }
};