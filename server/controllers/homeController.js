const Product = require('../models/Product');
const Promotion = require('../models/Promotion');
const Banner = require('../models/Banner');
const Blog = require('../models/Blog');
const Brand = require('../models/Brand');
const Feedback = require('../models/Feedback');
const Home = require('../models/Home');

exports.getHomeData = async (req, res) => {
    try {
        const [bestSellers, newProducts, promotions, banners, blogs, brands, feedbacks, homeConfigData] = await Promise.all([
            Product.find().sort({ soldCount: -1 }).limit(8), // Bán chạy
            Product.find().sort({ created_at: -1 }).limit(8), // Mới nhất
            Promotion.find().sort({ created_at: -1 }).limit(4), // Khuyến mãi
            Banner.find().sort({ created_at: -1 }), // Banner
            Blog.find().sort({ created_at: -1 }).limit(5), // Bài viết
            Brand.find().sort({ created_at: -1 }), // Thương hiệu
            Feedback.find().sort({ created_at: -1 }).limit(6), // Feedback 
            Home.findOne() // Cấu hình trang chủ
        ]);

        let homeConfig = homeConfigData;
        if (!homeConfig) {
            // Đảm bảo không lỗi nếu chưa seed
            homeConfig = new Home();
        }

        res.status(200).json({
            homeConfig,
            bestSellers,
            newProducts,
            promotions,
            banners,
            blogs,
            brands,
            feedbacks
        });
    } catch (error) {
        console.error("Lỗi lấy dữ liệu trang chủ:", error);
        res.status(500).json({ error: "Lỗi máy chủ khi lấy dữ liệu home" });
    }
};
