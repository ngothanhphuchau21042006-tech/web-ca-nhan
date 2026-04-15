const Promotion = require('../models/Promotion');
const Product = require('../models/Product');
const Banner = require('../models/Banner');
const Blog = require('../models/Blog');
const User = require('../models/User');
const Order = require('../models/Order');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const Feedback = require('../models/Feedback');
const Home = require('../models/Home');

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

async function seedDatabase() {
    try {
        // --- SEED HOME CONFIG ---
        const homeCount = await Home.countDocuments();
        if (homeCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho cấu hình Home...");
            await Home.create({
                heroTitle: 'Bộ Sưu Tập Độc Quyền',
                heroSubtitle: 'Tương Lai Trong Tầm Tay',
                seoTitle: 'VISIONARY TECH - Công Nghệ Đỉnh Cao',
                seoDescription: 'Mua sắm thiết bị công nghệ chính hãng với chất lượng phục vụ tốt nhất.'
            });
            console.log("✅ Đã tạo cấu hình Home.");
        }

        // --- SEED PROMOTIONS ---
        const promoCount = await Promotion.countDocuments();
        if (promoCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection promotions...");
            const sampleData = [
                {
                    title: 'Laptop Gaming ASUS ROG Strix G16',
                    brand: 'ASUS',
                    price: 25000000,
                    oldPrice: 30000000,
                    soldCount: 1520,
                    category: 'Laptop Gaming',
                    views: 8900,
                    img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop'
                },
                {
                    title: 'Bàn phím cơ Logitech G Pro X TKL',
                    brand: 'Logitech',
                    price: 2200000,
                    oldPrice: 2800000,
                    soldCount: 2450,
                    category: 'Bàn phím',
                    views: 11000,
                    img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop'
                },
                {
                    title: 'Chuột Razer DeathAdder V3 Pro',
                    brand: 'Razer',
                    price: 3500000,
                    oldPrice: 4200000,
                    soldCount: 850,
                    category: 'Chuột',
                    views: 4500,
                    img: 'https://images.unsplash.com/photo-1527864550472-74d39f6004ef?q=80&w=600&auto=format&fit=crop'
                },
                {
                    title: 'Màn hình LG UltraGear 27" 2K 180Hz',
                    brand: 'LG',
                    price: 7500000,
                    oldPrice: 9000000,
                    soldCount: 1450,
                    category: 'Màn hình',
                    views: 3200,
                    img: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=600&auto=format&fit=crop'
                }
            ];
            await Promotion.insertMany(sampleData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho promotions.");
        }

        // --- SEED PRODUCTS ---
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection products...");
            const productData = [
                // --- APPLE (10 products) ---
                { title: 'iPhone 15 Pro Titanium 256GB', brand: 'APPLE', price: 28990000, oldPrice: 30990000, soldCount: 12500, category: 'Điện Thoại', views: 54000, img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=600&auto=format&fit=crop', description: 'Thiết kế Titanium hàng không, chip A17 Pro mạnh mẽ nhất thế giới.', colors: ['Titan tự nhiên', 'Titan xanh', 'Titan đen'], storages: ['128GB', '256GB', '512GB'] },
                { title: 'MacBook Pro M3 Max 14"', brand: 'APPLE', price: 64990000, oldPrice: 68990000, soldCount: 820, category: 'Apple', views: 32000, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop', description: 'Sức mạnh chuyên nghiệp từ chip M3 Max.', colors: ['Space Black', 'Silver'], storages: ['16GB/512GB', '32GB/1TB'] },
                { title: 'iPad Air M2 11"', brand: 'APPLE', price: 16900000, soldCount: 4800, category: 'Apple', views: 18000, img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop', description: 'Mạnh mẽ với chip M2, màn hình Liquid Retina tuyệt đẹp.', colors: ['Xanh dương', 'Tím', 'Xám'] },
                { title: 'Apple Watch Series 9 GPS', brand: 'APPLE', price: 9900000, oldPrice: 10900000, soldCount: 3100, category: 'Đồng Hồ', views: 25000, img: 'https://images.unsplash.com/photo-1544117518-e796329d4b4a?q=80&w=600&auto=format&fit=crop', description: 'Theo dõi sức khỏe và kết nối dễ dàng.', colors: ['Midnight', 'Starlight'] },
                { title: 'AirPods Pro 2 USB-C', brand: 'APPLE', price: 5990000, oldPrice: 6500000, soldCount: 15000, category: 'Phụ Kiện', views: 60000, img: 'https://images.unsplash.com/photo-1588423770574-91023ad665e5?q=80&w=600&auto=format&fit=crop', description: 'Chống ồn chủ động vượt trội và âm thanh sắc nét.' },
                { title: 'Mac Studio M2 Ultra', brand: 'APPLE', price: 124990000, soldCount: 150, category: 'Apple', views: 12000, img: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?q=80&w=600&auto=format&fit=crop', description: 'Máy trạm nhỏ gọn với sức mạnh kinh hoàng.' },
                { title: 'MacBook Air M3 13"', brand: 'APPLE', price: 27990000, oldPrice: 29990000, soldCount: 6500, category: 'Apple', views: 45000, img: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=600&auto=format&fit=crop', description: 'Laptop quốc dân bền bỉ, pin cực lâu.' },
                { title: 'Apple Pencil Pro', brand: 'APPLE', price: 3490000, soldCount: 1200, category: 'Phụ Kiện', views: 5000, img: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?q=80&w=600&auto=format&fit=crop' },
                { title: 'iPhone 13 128GB', brand: 'APPLE', price: 13990000, oldPrice: 15990000, soldCount: 25000, category: 'Điện Thoại', views: 120000, img: 'https://images.unsplash.com/photo-1634403665482-7aa51663459e?q=80&w=600&auto=format&fit=crop' },
                { title: 'Apple TV 4K 2022', brand: 'APPLE', price: 3490000, soldCount: 900, category: 'Phụ Kiện', views: 3500, img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=600&auto=format&fit=crop' },

                // --- ĐIỆN THOẠI (10 products) ---
                { title: 'Samsung Galaxy S24 Ultra', brand: 'SAMSUNG', price: 29990000, oldPrice: 33990000, soldCount: 5600, category: 'Điện Thoại', views: 42000, img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600&auto=format&fit=crop' },
                { title: 'Google Pixel 8 Pro', brand: 'GOOGLE', price: 19500000, soldCount: 1500, category: 'Điện Thoại', views: 12000, img: 'https://images.unsplash.com/photo-1598327105666-5b89a81a176d?q=80&w=600&auto=format&fit=crop' },
                { title: 'Xiaomi 14 Ultra Chính Hãng', brand: 'XIAOMI', price: 26500000, oldPrice: 29990000, soldCount: 1200, category: 'Điện Thoại', views: 15000, img: 'https://images.unsplash.com/photo-1596742578443-76ad2ef525b5?q=80&w=600&auto=format&fit=crop' },
                { title: 'Oppo Find N3 Flip', brand: 'OPPO', price: 20990000, soldCount: 800, category: 'Điện Thoại', views: 8500, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop' },
                { title: 'Sony Xperia 1 V', brand: 'SONY', price: 21990000, soldCount: 350, category: 'Điện Thoại', views: 11000, img: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=600&auto=format&fit=crop' },
                { title: 'Samsung Galaxy Z Fold 5', brand: 'SAMSUNG', price: 32990000, oldPrice: 39990000, soldCount: 2200, category: 'Điện Thoại', views: 28000, img: 'https://images.unsplash.com/photo-1610945264445-45d8bd1065e9?q=80&w=600&auto=format&fit=crop' },
                { title: 'Asus ROG Phone 8 Pro', brand: 'ASUS', price: 25990000, soldCount: 600, category: 'Điện Thoại', views: 9000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop' },
                { title: 'Nothing Phone (2)', brand: 'NOTHING', price: 12500000, soldCount: 450, category: 'Điện Thoại', views: 15000, img: 'https://images.unsplash.com/photo-1598327105666-5b89a81a176d?q=80&w=600&auto=format&fit=crop' },
                { title: 'Redmi Note 13 Pro+ 5G', brand: 'XIAOMI', price: 8990000, oldPrice: 10490000, soldCount: 15000, category: 'Điện Thoại', views: 40000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop' },
                { title: 'Vivo X100 Pro', brand: 'VIVO', price: 18990000, soldCount: 700, category: 'Điện Thoại', views: 6500, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop' },

                // --- LAPTOP (8 products) ---
                { title: 'Dell XPS 13 2024', brand: 'DELL', price: 34500000, oldPrice: 38000000, soldCount: 1200, category: 'Laptop', views: 15000, img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop' },
                { title: 'Laptop Gaming ASUS ROG Strix G16', brand: 'ASUS', price: 29990000, oldPrice: 34990000, soldCount: 2500, category: 'Laptop', views: 22000, img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop' },
                { title: 'HP Spectre x360 14', brand: 'HP', price: 36990000, soldCount: 450, category: 'Laptop', views: 6800, img: 'https://images.unsplash.com/photo-1589561084283-f3045391d18d?q=80&w=600&auto=format&fit=crop' },
                { title: 'Lenovo Legion 5i Pro Gen 9', brand: 'LENOVO', price: 31500000, oldPrice: 35000000, soldCount: 1800, category: 'Laptop', views: 19000, img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600&auto=format&fit=crop' },
                { title: 'MSI Katana 15 B13V', brand: 'MSI', price: 24990000, oldPrice: 28990000, soldCount: 3200, category: 'Laptop', views: 21000, img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=600&auto=format&fit=crop' },
                { title: 'Acer Swift Go 14 AI', brand: 'ACER', price: 16990000, soldCount: 950, category: 'Laptop', views: 8000, img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=600&auto=format&fit=crop' },
                { title: 'LG Gram 16 2024', brand: 'LG', price: 32500000, soldCount: 300, category: 'Laptop', views: 5000, img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop' },
                { title: 'TUF Gaming A15 2023', brand: 'ASUS', price: 19990000, oldPrice: 22990000, soldCount: 4200, category: 'Laptop', views: 28000, img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop' },

                // --- PHỤ KIỆN (10 products) ---
                { title: 'Chuột Logitech G Pro X Superlight', brand: 'LOGITECH', price: 2900000, oldPrice: 3500000, soldCount: 8000, category: 'Phụ Kiện', views: 45000, img: 'https://images.unsplash.com/photo-1527864550472-74d39f6004ef?q=80&w=600&auto=format&fit=crop' },
                { title: 'Bàn phím Akko 3098B Plus OC', brand: 'AKKO', price: 1850000, soldCount: 5200, category: 'Phụ Kiện', views: 32000, img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop' },
                { title: 'Tai nghe Sony WH-1000XM5', brand: 'SONY', price: 7490000, oldPrice: 8500000, soldCount: 6500, category: 'Phụ Kiện', views: 55000, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop' },
                { title: 'Loa Marshall Stanmore III', brand: 'MARSHALL', price: 9900000, soldCount: 1500, category: 'Phụ Kiện', views: 18000, img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=600&auto=format&fit=crop' },
                { title: 'Hub USB-C 10 in 1 Baseus', brand: 'BASEUS', price: 1200000, soldCount: 3500, category: 'Phụ Kiện', views: 12000, img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc72635?q=80&w=600&auto=format&fit=crop' },
                { title: 'Sạc 65W GaN Aukey', brand: 'AUKEY', price: 750000, oldPrice: 950000, soldCount: 12000, category: 'Phụ Kiện', views: 30000, img: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?q=80&w=600&auto=format&fit=crop' },
                { title: 'Tay cầm PS5 DualSense', brand: 'SONY', price: 1850000, soldCount: 4500, category: 'Phụ Kiện', views: 22000, img: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=600&auto=format&fit=crop' },
                { title: 'Loa Bluetooth JBL Flip 6', brand: 'JBL', price: 2500000, oldPrice: 2900000, soldCount: 9500, category: 'Phụ Kiện', views: 40000, img: 'https://images.unsplash.com/photo-1512446816042-444d641267d4?q=80&w=600&auto=format&fit=crop' },
                { title: 'Webcam C922 Logitech', brand: 'LOGITECH', price: 1990000, soldCount: 2200, category: 'Phụ Kiện', views: 15000, img: 'https://images.unsplash.com/photo-1588345921523-c2dca8811dbb?q=80&w=600&auto=format&fit=crop' },
                { title: 'Bàn di chuột SteelSeries Qck', brand: 'STEELSERIES', price: 450000, soldCount: 15000, category: 'Phụ Kiện', views: 35000, img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop' },

                // --- ĐỒNG HỒ (7 products) ---
                { title: 'Samsung Galaxy Watch 6 classic', brand: 'SAMSUNG', price: 7900000, oldPrice: 8900000, soldCount: 3500, category: 'Đồng Hồ', views: 18000, img: 'https://images.unsplash.com/photo-1508685096489-7aac29a7d93a?q=80&w=600&auto=format&fit=crop' },
                { title: 'Garmin Forerunner 255 Music', brand: 'GARMIN', price: 9550000, soldCount: 1200, category: 'Đồng Hồ', views: 9500, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop' },
                { title: 'Huawei Watch GT 4', brand: 'HUAWEI', price: 5490000, oldPrice: 5990000, soldCount: 4200, category: 'Đồng Hồ', views: 15000, img: 'https://images.unsplash.com/photo-1544117518-e796329d4b4a?q=80&w=600&auto=format&fit=crop' },
                { title: 'Amazfit T-Rex 2', brand: 'AMAZFIT', price: 4200000, soldCount: 3100, category: 'Đồng Hồ', views: 11000, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop' },
                { title: 'Casio G-Shock GA-2100', brand: 'CASIO', price: 3500000, soldCount: 12000, category: 'Đồng Hồ', views: 32000, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop' },
                { title: 'Apple Watch SE 2023', brand: 'APPLE', price: 6500000, oldPrice: 7200000, soldCount: 8500, category: 'Đồng Hồ', views: 38000, img: 'https://images.unsplash.com/photo-1544117518-e796329d4b4a?q=80&w=600&auto=format&fit=crop' },
                { title: 'Garmin Instinct 2 Solar', brand: 'GARMIN', price: 10490000, soldCount: 600, category: 'Đồng Hồ', views: 6500, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop' },

                // --- PC & MÁY IN (5 products) ---
                { title: 'PC Gaming MyAcademy G1 (i5/RTX 4060)', brand: 'CUSTOM', price: 21500000, oldPrice: 24000000, soldCount: 250, category: 'PC, Máy in', views: 5600, img: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=600&auto=format&fit=crop' },
                { title: 'Máy in HP LaserJet M211dw', brand: 'HP', price: 4250000, soldCount: 1500, category: 'PC, Máy in', views: 4200, img: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=600&auto=format&fit=crop' },
                { title: 'Màn hình Dell UltraSharp U2723QE', brand: 'DELL', price: 13990000, soldCount: 950, category: 'PC, Máy in', views: 12000, img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop' },
                { title: 'Máy quét Canon Lide 300', brand: 'CANON', price: 1850000, soldCount: 400, category: 'PC, Máy in', views: 2500, img: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=600&auto=format&fit=crop' },
                { title: 'PC Đồ Hoạ Workstation Z1', brand: 'CUSTOM', price: 45000000, soldCount: 80, category: 'PC, Máy in', views: 4500, img: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=600&auto=format&fit=crop' }
            ];
            // CHÚ Ý: Slug phải duy nhất, nếu không insertMany sẽ lỗi
            const preparedData = productData.map(p => ({
                ...p,
                slug: `${slugify(p.title)}-${Math.random().toString(36).substring(7)}`, // Thêm suffix để đảm bảo thực sự duy nhất
                description: p.description || 'Sản phẩm công nghệ cao cấp, chính hãng với hiệu năng vượt trội.',
                views: p.views || Math.floor(Math.random() * 5000),
                soldCount: p.soldCount || Math.floor(Math.random() * 2000)
            }));

            await Product.insertMany(preparedData);
            console.log(`✅ Đã tạo xong ${preparedData.length} dữ liệu mẫu cho products.`);
        }

        // --- SEED BANNERS ---
        const bannerCount = await Banner.countDocuments();
        if (bannerCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection banners...");
            const bannerData = [
                {
                    badge: '🔥 SẢN PHẨM HOT NHẤT',
                    title: 'iPhone 15 Pro Max',
                    desc: 'Sức mạnh vượt ranh giới. Trải nghiệm chip A17 Pro đỉnh cao và thiết kế Titanium khung viền siêu mỏng.',
                    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop',
                    link: '/category/dien-thoai'
                },
                {
                    badge: '🌟 BÁN CHẠY TOP 1',
                    title: 'MacBook M-Series',
                    desc: 'Chiếc laptop quốc dân nay mỏng nhẹ và mạnh mẽ hơn bao giờ hết với sức mạnh từ chip Apple Silicon.',
                    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop',
                    link: '/products'
                },
                {
                    badge: '✨ SIÊU PHẨM CHUYÊN NGHIỆP',
                    title: 'iPad Pro OLED',
                    desc: 'Thiết kế siêu mỏng nhẹ kỷ lục, màn hình OLED rực rỡ và sức mạnh xử lý khủng khiếp.',
                    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
                    link: '/products'
                }
            ];
            await Banner.insertMany(bannerData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho banners.");
        }

        // --- SEED BLOGS ---
        const blogCount = await Blog.countDocuments();
        if (blogCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection blogs...");
            const blogData = [
                {
                    title: 'Xu hướng công nghệ 2024: Kỷ nguyên AI lên ngôi',
                    excerpt: 'Khám phá những công nghệ đột phá sẽ thay đổi thế giới trong năm tới với sự bùng nổ của trí tuệ nhân tạo.',
                    content: 'Nội dung chi tiết bài viết về xu hướng công nghệ... AI đang thâm nhập vào mọi ngóc ngách của đời sống...',
                    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
                    author: 'Quản trị viên'
                },
                {
                    title: 'Đánh giá chi tiết iPhone 15 Pro sau 6 tháng sử dụng',
                    excerpt: 'Liệu khung viền Titanium và nút Action có thực sự mang lại trải nghiệm khác biệt? Hãy cùng tìm hiểu.',
                    content: 'Sau 6 tháng, iPhone 15 Pro vẫn là một trong những chiếc điện thoại tốt nhất hiện nay...',
                    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=600&auto=format&fit=crop',
                    author: 'Hoàng Long'
                },
                {
                    title: 'Top 5 bàn phím cơ không dây đáng mua nhất 2024',
                    excerpt: 'Bạn đang tìm kiếm một chiếc bàn phím vừa đẹp vừa cho cảm giác gõ tốt? Đừng bỏ qua danh sách này.',
                    content: 'Keychron, Logitech và Razer đều có những ứng cử viên sáng giá cho vị trí này...',
                    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop',
                    author: 'Minh Tuấn'
                }
            ];
            await Blog.insertMany(blogData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho blogs.");
        }

        // --- SEED USERS ---
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection users...");
            const userData = [
                {
                    name: 'Admin My Academy',
                    email: 'admin@myacademy.com',
                    password: 'adminpassword',
                    role: 'admin',
                    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
                    phone: '0988888888',
                    address: '99 Lê Lợi, Quận 1, TP. HCM',
                    age: 25
                },
                {
                    name: 'Khách hàng mẫu',
                    email: 'user@gmail.com',
                    password: 'userpassword',
                    role: 'user',
                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
                    phone: '0912345678',
                    address: '123 Đường ABC, Quận 1, TP. HCM',
                    age: 22
                }
            ];
            await User.insertMany(userData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho users.");
        }

        // --- SEED ORDERS ---
        const orderCount = await Order.countDocuments();
        if (orderCount === 0) {
            const customer = await User.findOne({ role: 'user' });
            const sampleProduct = await Product.findOne();
            if (customer && sampleProduct) {
                console.log("🌱 Đang tạo dữ liệu mẫu cho collection orders...");
                const orderData = [
                    {
                        userId: customer._id,
                        items: [
                            {
                                productId: sampleProduct._id,
                                title: sampleProduct.title,
                                price: sampleProduct.price,
                                quantity: 1
                            }
                        ],
                        totalAmount: sampleProduct.price,
                        address: customer.address,
                        status: 'completed'
                    }
                ];
                await Order.insertMany(orderData);
                console.log("✅ Đã tạo xong dữ liệu mẫu cho orders.");
            }
        }

        // --- SEED CATEGORIES ---
        const categoryCount = await Category.countDocuments();
        if (categoryCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection categories...");
            const categoryData = [
                { name: 'Laptop Gaming', description: 'Laptop cấu hình cực khủng cho game thủ', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop' },
                { name: 'Smartphone', description: 'Điện thoại di động thời thượng', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop' },
                { name: 'Tai nghe', description: 'Trải nghiệm âm thanh đỉnh cao', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop' }
            ];
            await Category.insertMany(categoryData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho categories.");
        }

        // --- SEED BRANDS ---
        const brandCount = await Brand.countDocuments();
        if (brandCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection brands...");
            const brandData = [
                { name: 'APPLE', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
                { name: 'SAMSUNG', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
                { name: 'SONY', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg' },
                { name: 'LOGITECH', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Logitech_logo.svg' }
            ];
            await Brand.insertMany(brandData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho brands.");
        }

        // --- SEED FEEDBACKS ---
        const feedbackCount = await Feedback.countDocuments();
        if (feedbackCount === 0) {
            console.log("🌱 Đang tạo dữ liệu mẫu cho collection feedbacks...");
            const feedbackData = [
                { customerName: 'Hoàng Thái Hà', comment: 'Sản phẩm mua ở đây rất chất lượng, giao hàng siêu nhanh. Mình cực kỳ hài lòng với dịch vụ chăm sóc khách hàng!', rating: 5, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop' },
                { customerName: 'Trần Văn Duy', comment: 'Luôn tin tưởng vào MyAcademy. Hàng chính hãng, đóng gói tỉ mỉ và giá cả lại cạnh tranh nhất thị trường.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' },
                { customerName: 'Lê Minh Thành', comment: 'Chất lượng quá ổn áp trong tầm giá, chế độ bảo hành rõ ràng. Chắc chắn sẽ tiếp tục ủng hộ shop lâu dài.', rating: 4, avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop' }
            ];
            await Feedback.insertMany(feedbackData);
            console.log("✅ Đã tạo xong dữ liệu mẫu cho feedbacks.");
        }

    } catch (err) {
        console.error("❌ Lỗi khi seed dữ liệu:", err);
    }
}

module.exports = seedDatabase;
