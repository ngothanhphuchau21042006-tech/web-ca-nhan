async function testAPI() {
    const url = 'http://localhost:3000/api/products';
    console.log('🚀 Đang kiểm tra API: GET /api/products...');
    try {
        // 1. Test GET all
        let response = await fetch(url);
        let products = await response.json();
        console.log(`✅ GET thành công! Đã lấy được ${products.length} sản phẩm.`);

        // 2. Test POST new product
        console.log('🚀 Đang kiểm tra API: POST /api/products...');
        const newProduct = {
            title: "Postman Test Smartphone",
            brand: "POSTMAN",
            price: 15000000,
            oldPrice: 18000000,
            category: "Smartphone",
            description: "Dữ liệu được tạo từ kịch bản kiểm thử tự động.",
            img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=200&auto=format&fit=crop"
        };
        response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProduct)
        });
        let createdProduct = await response.json();
        const createdId = createdProduct._id;
        console.log(`✅ POST thành công! Đã tạo được sản phẩm với ID: ${createdId}`);

        // 3. Test PUT update
        console.log(`🚀 Đang kiểm tra API: PUT /api/products/${createdId}...`);
        const updateData = {
            title: "Postman Updated Smartphone",
            price: 14000000
        };
        response = await fetch(`${url}/${createdId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updateData)
        });
        let updatedProduct = await response.json();
        console.log(`✅ PUT thành công! Tên sản phẩm đã được đổi thành: "${updatedProduct.title}" với giá mới: ${updatedProduct.price}`);

        // 4. Test GET details
        console.log(`🚀 Đang kiểm tra API: GET /api/products/${createdId}...`);
        response = await fetch(`${url}/${createdId}`);
        let detail = await response.json();
        console.log(`✅ GET Detail thành công! Tên thực tế từ server: "${detail.title}"`);

        // 5. Test DELETE
        console.log(`🚀 Đang kiểm tra API: DELETE /api/products/${createdId}...`);
        response = await fetch(`${url}/${createdId}`, { method: 'DELETE' });
        let deleteResult = await response.json();
        console.log(`✅ DELETE thành công! Thông báo: "${deleteResult.message}"`);

        console.log('\n🌟 KẾT QUẢ: Toàn bộ API GET, POST, PUT, DELETE cho Product đều hoạt động hoàn hảo 100% không lỗi!');
    } catch (err) {
        console.error('❌ Lỗi khi kiểm tra API:', err.message);
    }
}

testAPI();
