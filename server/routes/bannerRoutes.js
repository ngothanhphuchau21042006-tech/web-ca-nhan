const express = require('express');
const router = express.Router();
const Banner = require('../models/Banner');

// GET all banners
router.get('/', async (req, res) => {
    try {
        const banners = await Banner.find();
        res.json(banners);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new banner
router.post('/', async (req, res) => {
    const banner = new Banner({
        badge: req.body.badge,
        title: req.body.title,
        desc: req.body.desc,
        image: req.body.image,
        link: req.body.link
    });

    try {
        const newBanner = await banner.save();
        res.status(201).json(newBanner);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
