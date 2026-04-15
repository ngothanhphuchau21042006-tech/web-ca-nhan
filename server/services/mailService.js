const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'ntphau21@gmail.com', 
        pass: 'ajwa jukw ggsz gqxq'        
    }
});

exports.sendOrderEmail = async (order, userEmail, adminEmail = 'ntphau21@gmail.com') => {
    try {
        const itemsList = order.items.map(item => 
            `<li>${item.title} x ${item.quantity} - ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}</li>`
        ).join('');

        const htmlContent = `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee;">
                <h2 style="color: #0ea5e9;">Cảm ơn bạn đã đặt hàng!</h2>
                <p>Mã đơn hàng: <b>#${order._id.toString().slice(-8)}</b></p>
                <p>Địa chỉ giao hàng: ${order.address}</p>
                <hr>
                <h3>Chi tiết sản phẩm:</h3>
                <ul>${itemsList}</ul>
                <h3>Tổng cộng: <span style="color: #ef4444;">${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}</span></h3>
                <p>Chúng tôi sẽ sớm liên hệ để giao hàng cho bạn.</p>
            </div>
        `;

        // Gửi cho khách hàng
        await transporter.sendMail({
            from: '"MyAcademy PHSTORE" <shop.myacademy@gmail.com>',
            to: userEmail,
            subject: `[MyAcademy] Xác nhận đơn hàng #${order._id.toString().slice(-8)}`,
            html: htmlContent
        });

        // Gửi cho Admin
        await transporter.sendMail({
            from: '"Hệ thống PHSTORE" <shop.myacademy@gmail.com>',
            to: adminEmail,
            subject: `🔔 ĐƠN HÀNG MỚI: #${order._id.toString().slice(-8)}`,
            html: `<h3>Có đơn hàng mới từ khách hàng!</h3>${htmlContent}`
        });

        console.log("Email sent successfully");
    } catch (error) {
        console.error("Error sending email:", error);
    }
};
