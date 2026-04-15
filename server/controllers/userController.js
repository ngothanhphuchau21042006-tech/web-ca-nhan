const User = require('../models/User');

// Register
exports.register = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        // Simple check
        if (!name || !email || !password) {
            return res.status(400).json({ error: "Vui lòng nhập đầy đủ Name, Email và Password" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "Email này đã được đăng ký!" });
        }

        const newUser = new User({ name, email, password, age });
        await newUser.save();

        res.status(201).json({ message: "Đăng ký thành công!", user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } });
    } catch (err) {
        res.status(500).json({ error: "Lỗi Server khi đăng ký" });
    }
};

// Login

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ error: "Email hoặc Mật khẩu không đúng" });
        }
        res.json({ message: "Đăng nhập thành công!", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ error: "Lỗi Server khi đăng nhập" });
    }
};

// Update user info
exports.updateUserProfile = async (req, res) => {
    try {
        const { name, phone, address, avatar, email, role } = req.body;
        const updateData = { name, phone, address, avatar };
        
        if (email) updateData.email = email;
        if (role) updateData.role = role;

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).select('-password');

        if (!updatedUser) return res.status(404).json({ error: "Không tìm thấy user" });

        res.json({ message: "Cập nhật thành công!", user: updatedUser });
    } catch (err) {
        res.status(500).json({ error: "Lỗi Server khi cập nhật" });
    }
};

// Delete user (Admin)
exports.deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).json({ error: "Không tìm thấy user" });
        res.json({ message: "Xóa người dùng thành công!" });
    } catch (err) {
        res.status(500).json({ error: "Lỗi Server khi xóa user" });
    }
};

// Get all users (Admin)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: "Lỗi Server khi lấy danh sách users" });
    }
};

