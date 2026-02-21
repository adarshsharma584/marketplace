const express = require('express');
const router = express.Router();
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/authMiddleware');

// @desc    Register a vendor profile
// @route   POST /api/mgmt/vendor/register
router.post('/vendor/register', protect, async (req, res) => {
    const { storeName, description } = req.body;
    try {
        const vendor = await Vendor.create({
            userId: req.user._id,
            storeName,
            description
        });
        // Update user role to vendor or keep track
        await User.findByIdAndUpdate(req.user._id, { vendorId: vendor._id });
        res.status(201).json(vendor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get vendor stats (for dashboard)
// @route   GET /api/mgmt/vendor/stats
router.get('/vendor/stats', protect, authorize('vendor'), async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ userId: req.user._id });
        const orders = await Order.find({ 'items.vendorId': vendor._id }); // Simplified logic
        res.json({ vendor, orderCount: orders.length });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Admin: Get all vendors
// @route   GET /api/mgmt/admin/vendors
router.get('/admin/vendors', protect, authorize('admin'), async (req, res) => {
    const vendors = await Vendor.find().populate('userId', 'name email');
    res.json(vendors);
});

// @desc    Admin: Moderate vendor
// @route   PUT /api/mgmt/admin/vendor/:id
router.put('/admin/vendor/:id', protect, authorize('admin'), async (req, res) => {
    const { status } = req.body;
    const vendor = await Vendor.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(vendor);
});

module.exports = router;
