const Product = require('../models/Product');
const Promotion = require('../models/Promotion');
const Banner = require('../models/Banner');
const Blog = require('../models/Blog');

// Hàm tạo Slug (URL thân thiện) từ tiêu đề
const slugify = (text) => {
    if (!text) return "";
    return text.toString().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Xóa dấu tiếng Việt
        .replace(/[đĐ]/g, "d")
        .replace(/[^a-z0-9\s]/g, "") // Xóa ký tự đặc biệt
        .replace(/\s+/g, "-") // Thay khoảng trắng bằng gạch ngang
        .replace(/-+/g, "-") // Xóa gạch ngang thừa
        .trim();
};

exports.getProducts = async (req, res) => {
    try {
        const { category, brand } = req.query;
        let query = {};
        if (category) {
            query.category = { $regex: category, $options: 'i' };
        }
        if (brand) {
            query.brand = { $regex: brand, $options: 'i' };
        }
        
        const products = await Product.find(query).sort({ created_at: -1 });
        res.status(200).json(products);
    } catch (error) {
        console.error("Lỗi khi truy vấn Database:", error);
        res.status(500).json({ error: "Không kết nối được vào MongoDB để lấy products." });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
        res.status(200).json(product);
    } catch (error) {
        console.error("Lỗi khi lấy chi tiết sản phẩm:", error);
        res.status(500).json({ error: "Lỗi kết nối MongoDB" });
    }
};

exports.getProductBySlug = async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.slug });
        if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm qua slug" });
        res.status(200).json(product);
    } catch (error) {
        console.error("Lỗi khi lấy sản phẩm qua slug:", error);
        res.status(500).json({ error: "Thử tìm kiếm qua ID nếu slug thất bại" });
    }
};

/**
 * GỘP API TẠI SERVER: Trả về Product, Promotion, Banner và Blog trong 1 gói duy nhất
 * Giúp giảm số lượng request HTTP, tăng tốc độ load trang Frontend
 */
exports.getHomeData = async (req, res) => {
    try {
        // Chạy song song 4 lệnh tìm kiếm để tối ưu tốc độ tối đa
        const [allProducts, banners, blogs, feedbacks, brands] = await Promise.all([
            Product.find().sort({ created_at: -1 }), 
            Banner.find().sort({ created_at: -1 }),
            Blog.find().sort({ created_at: -1 }).limit(10),
            Feedback.find().sort({ created_at: -1 }).limit(10),
            Brand.find()
        ]);

        // Phân loại sản phẩm tại server cho frontend dễ dùng
        const bestSellers = allProducts.filter(p => (p.soldCount || 0) > 1000).slice(0, 10);
        const newProducts = allProducts.slice(0, 10);
        const promotions = allProducts.filter(p => p.oldPrice && p.oldPrice > p.price).slice(0, 10);

        res.status(200).json({
            bestSellers,
            newProducts,
            promotion: promotions, // frontend expects this name
            banners,
            blogs,
            feedbacks,
            brands
        });
    } catch (error) {
        console.error("Lỗi lấy dữ liệu tổng hợp:", error);
        res.status(500).json({ error: "Lỗi máy chủ khi lấy dữ liệu home" });
    }
};
exports.createProduct = async (req, res) => {
    try {
        const product = new Product({
            title: req.body.title,
            slug: req.body.slug || slugify(req.body.title),
            brand: req.body.brand,
            price: req.body.price,
            oldPrice: req.body.oldPrice,
            img: req.body.img,
            category: req.body.category,
            description: req.body.description,
            soldCount: req.body.soldCount || 0,
            views: req.body.views || 0,
            colors: req.body.colors || [],
            storages: req.body.storages || [],
            variants: req.body.variants || []
        });
        const newProduct = await product.save();
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("Lỗi khi tạo sản phẩm:", error);
        res.status(400).json({ error: "Lỗi định dạng dữ liệu sản phẩm" });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                slug: req.body.slug || slugify(req.body.title),
                brand: req.body.brand,
                price: req.body.price,
                oldPrice: req.body.oldPrice,
                img: req.body.img,
                category: req.body.category,
                description: req.body.description,
                soldCount: req.body.soldCount,
                views: req.body.views,
                colors: req.body.colors,
                storages: req.body.storages,
                variants: req.body.variants
            },
            { new: true } // Trả về data sau khi update
        );
        if (!updatedProduct) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error("Lỗi khi cập nhật sản phẩm:", error);
        res.status(400).json({ error: "Lỗi khi cập nhật dữ liệu" });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
        res.status(200).json({ message: "Đã xóa sản phẩm thành công", product: deletedProduct });
    } catch (error) {
        console.error("Lỗi khi xóa sản phẩm:", error);
        res.status(500).json({ error: "Lỗi khi xóa sản phẩm khỏi MongoDB" });
    }
};

// Lấy danh sách danh mục (Cate) có trong DB
exports.getCategories = async (req, res) => {
    try {
        const categories = await Product.distinct('category');
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi lấy danh mục" });
    }
};

// Thống kê tổng lượt bán và xem (Stats)
exports.getStats = async (req, res) => {
    try {
        const [totalSoldCount, totalViews, totalProducts] = await Promise.all([
            Product.aggregate([{ $group: { _id: null, total: { $sum: "$soldCount" } } }]),
            Product.aggregate([{ $group: { _id: null, total: { $sum: "$views" } } }]),
            Product.countDocuments({})
        ]);

        res.status(200).json({
            totalSold: totalSoldCount[0] ? totalSoldCount[0].total : 0,
            totalViews: totalViews[0] ? totalViews[0].total : 0,
            totalProducts: totalProducts
        });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi tổng hợp thống kê" });
    }
};
