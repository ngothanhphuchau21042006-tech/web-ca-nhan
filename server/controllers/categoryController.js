const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ created_at: -1 });
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi lấy danh mục" });
    }
};

exports.createCategory = async (req, res) => {
    try {
        const category = new Category(req.body);
        const savedCategory = await category.save();
        res.status(201).json(savedCategory);
    } catch (error) {
        res.status(400).json({ error: "Lỗi khi tạo danh mục" });
    }
};

exports.updateCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục" });
        res.status(200).json(category);
    } catch (error) {
        res.status(400).json({ error: "Lỗi khi cập nhật danh mục" });
    }
};

exports.deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục" });
        res.status(200).json({ message: "Đã xóa danh mục thành công" });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi xóa danh mục" });
    }
};
