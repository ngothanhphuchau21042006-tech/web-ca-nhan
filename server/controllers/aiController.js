exports.askAI = async (req, res) => {
    try {
        const { message } = req.body;
        
        let response = "Chào bạn! Tôi là trợ lý ảo của Visionary Tech. ";
        
        const msg = message.toLowerCase();
        
        if (msg.includes("giá") || msg.includes("bao nhiêu")) {
            response += "Hiện tại các sản phẩm Apple đang có giá cực tốt. Bạn có thể xem danh sách sản phẩm ở trang chủ để biết giá chính xác nhé!";
        } else if (msg.includes("khuyến mãi") || msg.includes("giảm giá")) {
            response += "Chúng tôi đang có chương trình giảm giá lên đến 5,000,000đ cho iPhone 15 Pro Max. Bạn check mục Hot Deals nhé!";
        } else if (msg.includes("ship") || msg.includes("giao hàng")) {
            response += "Visionary Tech miễn phí giao hàng toàn quốc cho đơn hàng từ 10 triệu đồng ạ.";
        } else if (msg.includes("iphone") || msg.includes("apple")) {
            response += "Apple là thế mạnh của chúng tôi. Bạn cần tư vấn về iPhone, MacBook hay iPad ạ?";
        } else {
            response += "Cảm ơn bạn đã quan tâm. Bạn có thể để lại số điện thoại, nhân viên tư vấn sẽ gọi lại cho bạn ngay lập tức ạ!";
        }

        res.status(200).json({ reply: response });
    } catch (error) {
        console.error("Lỗi AI Chat:", error);
        res.status(500).json({ error: "Máy chủ AI đang bận." });
    }
};
