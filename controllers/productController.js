const Product = require('../models/Product');
const Buyer = require('../models/Buyer');
const Offer = require('../models/Offer');
const locationData = require('../data/location_data.json');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ─── Multer Storage Config ────────────────────────────────────────────────────
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, '../public/uploads');
        if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, 'product-' + unique + ext);
    }
});

const fileFilter = (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Only image files (jpg, png, webp) are allowed'), false);
    }
};

exports.upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 } // 2 MB
});
// ─── Farmer Dashboard ─────────────────────────────────────────────────────────
exports.getFarmerDashboard = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const products = await Product.find({ farmer: req.session.user.id, status: 'active' }).sort({ createdAt: -1 });
        const offers = await Offer.find({ farmer: req.session.user.id, status: 'pending' })
            .populate('product')
            .populate('buyer', 'name mobile')
            .sort({ createdAt: -1 });
        const acceptedOffers = await Offer.find({ farmer: req.session.user.id, status: 'accepted' })
            .populate('product')
            .populate('buyer', 'name mobile')
            .sort({ createdAt: -1 });

        res.render('farmer', { products, offers, acceptedOffers, locationData, error: null, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.render('farmer', { products: [], offers: [], acceptedOffers: [], locationData, error: 'Could not load products', user: req.session.user });
    }
};

// ─── Add Product ──────────────────────────────────────────────────────────────
exports.addProduct = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const { name, category, price, unit, quantity, description, state, district, taluka, village } = req.body;
        const imagePath = req.file ? req.file.filename : null;

        const product = new Product({
            name, category, price, unit, quantity, description,
            state, district, taluka, village,
            image: imagePath,
            farmer: req.session.user.id
        });
        await product.save();

        // Populate farmer details before emitting to clients
        const populatedProduct = await Product.findById(product._id).populate('farmer', 'name mobile');
        const io = req.app.get('io');
        if (io) {
            io.emit('productAdded', populatedProduct);
        }

        res.redirect('/farmer');
    } catch (err) {
        console.error(err);
        // Clean up uploaded file on error
        if (req.file) {
            const filePath = path.join(__dirname, '../public/uploads', req.file.filename);
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
        try {
            const products = await Product.find({ farmer: req.session.user.id }).sort({ createdAt: -1 });
            res.render('farmer', { products, locationData, error: 'Failed to add product', user: req.session.user });
        } catch (innerErr) {
            console.error(innerErr);
            res.render('farmer', { products: [], locationData, error: 'Failed to add product', user: req.session.user });
        }
    }
};

// ─── Delete Product ───────────────────────────────────────────────────────────
exports.deleteProduct = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const product = await Product.findOneAndDelete({ _id: req.params.id, farmer: req.session.user.id });
        // Remove the image file if it exists
        if (product && product.image) {
            const filePath = path.join(__dirname, '../public/uploads', product.image);
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }

        if (product) {
            const io = req.app.get('io');
            if (io) {
                io.emit('productDeleted', product._id);
            }
        }

        res.redirect('/farmer');
    } catch (err) {
        console.error(err);
        res.redirect('/farmer');
    }
};

// ─── Edit Product Form ────────────────────────────────────────────────────────
exports.getEditProduct = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const product = await Product.findOne({ _id: req.params.id, farmer: req.session.user.id });
        if (!product) return res.redirect('/farmer');

        res.render('edit-product', { product, locationData, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.redirect('/farmer');
    }
};

// ─── Update Full Product ──────────────────────────────────────────────────────
exports.updateProduct = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const product = await Product.findOne({ _id: req.params.id, farmer: req.session.user.id });
        if (!product) return res.redirect('/farmer');

        const { name, category, price, unit, quantity, description, state, district, taluka, village } = req.body;

        product.name = name;
        product.category = category;
        product.price = price;
        product.unit = unit;
        product.quantity = quantity;
        product.description = description;
        product.state = state;
        product.district = district;
        product.taluka = taluka;
        product.village = village;

        if (req.file) {
            if (product.image) {
                const oldFilePath = path.join(__dirname, '../public/uploads', product.image);
                if (fs.existsSync(oldFilePath)) fs.unlinkSync(oldFilePath);
            }
            product.image = req.file.filename;
        }

        await product.save();

        const io = req.app.get('io');
        if (io) {
            io.emit('productUpdated', product);
        }

        res.redirect('/farmer');
    } catch (err) {
        console.error(err);
        res.redirect('/farmer');
    }
};

// ─── Make Offer ───────────────────────────────────────────────────────────────
exports.makeOffer = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'buyer') {
        return res.redirect('/');
    }
    try {
        const product = await Product.findById(req.params.id);
        if (!product || product.status !== 'active' || product.quantity <= 0) return res.redirect('/buyer');

        const quantity = parseInt(req.body.quantity, 10);
        const offeredPrice = parseFloat(req.body.offeredPrice);

        if (!quantity || quantity < 1 || quantity > product.quantity || isNaN(offeredPrice) || offeredPrice < 0) {
            return res.redirect('/buyer');
        }

        const offer = new Offer({
            product: product._id,
            farmer: product.farmer,
            buyer: req.session.user.id,
            quantity: quantity,
            offeredPrice: offeredPrice
        });
        await offer.save();

        // Populate for socket emission
        const populatedOffer = await Offer.findById(offer._id).populate('product').populate('buyer', 'name mobile');
        const io = req.app.get('io');
        if (io) {
            io.emit('newOffer', populatedOffer);
        }

        res.redirect('/buyer');
    } catch (err) {
        console.error(err);
        res.redirect('/buyer');
    }
};

// ─── Accept Offer ─────────────────────────────────────────────────────────────
exports.acceptOffer = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const offer = await Offer.findOne({ _id: req.params.id, farmer: req.session.user.id }).populate('product').populate('buyer');
        if (!offer || !offer.product) return res.redirect('/farmer');

        offer.status = 'accepted';
        await offer.save();

        const product = offer.product;
        const buyer = offer.buyer;
        const farmer = req.session.user;
        const FarmerModel = require('../models/Farmer');
        const farmerUser = await FarmerModel.findById(farmer.id);

        const remainingQuantity = product.quantity - offer.quantity;
        product.quantity = remainingQuantity > 0 ? remainingQuantity : 0;
        product.status = remainingQuantity > 0 ? 'active' : 'sold';
        await product.save();

        if (product.status === 'sold') {
            // Delete all other offers for this product when it is fully sold
            await Offer.deleteMany({ product: product._id, _id: { $ne: offer._id } });
        }

        const io = req.app.get('io');
        if (io) {
            if (product.status === 'sold') {
                io.emit('productDeleted', product._id);
            } else {
                io.emit('productUpdated', {
                    _id: product._id,
                    name: product.name,
                    category: product.category,
                    price: product.price,
                    unit: product.unit,
                    quantity: product.quantity,
                    image: product.image,
                    village: product.village,
                    taluka: product.taluka,
                    district: product.district,
                    state: product.state,
                    description: product.description
                });
            }

            io.emit('offerAccepted', {
                _id: offer._id,
                buyerId: buyer._id,
                quantity: offer.quantity,
                offeredPrice: offer.offeredPrice,
                product: {
                    _id: product._id,
                    name: product.name,
                    category: product.category,
                    price: product.price,
                    unit: product.unit,
                    quantity: product.quantity,
                    image: product.image,
                    village: product.village,
                    taluka: product.taluka,
                    district: product.district,
                    state: product.state,
                    description: product.description
                },
                farmer: {
                    name: farmer.name,
                    mobile: farmerUser ? farmerUser.mobile : 'N/A'
                }
            });
        }

        res.redirect('/farmer');
    } catch (err) {
        console.error(err);
        res.redirect('/farmer');
    }
};

// ─── Reject Offer ─────────────────────────────────────────────────────────────
exports.rejectOffer = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'farmer') {
        return res.redirect('/');
    }
    try {
        const offer = await Offer.findOne({ _id: req.params.id, farmer: req.session.user.id }).populate('product');
        if (offer) {
            offer.status = 'rejected';
            await offer.save();

            const io = req.app.get('io');
            if (io) {
                io.emit('offerRejected', {
                    _id: offer._id,
                    buyerId: offer.buyer,
                    offeredPrice: offer.offeredPrice,
                    productName: offer.product ? offer.product.name : 'Product',
                    productId: offer.product ? offer.product._id : null
                });
            }
        }
        res.redirect('/farmer');
    } catch (err) {
        console.error(err);
        res.redirect('/farmer');
    }
};

// ─── Buyer Dashboard ──────────────────────────────────────────────────────────
exports.getBuyerDashboard = async (req, res) => {
    if (!req.session.user || req.session.user.role !== 'buyer') {
        return res.redirect('/');
    }
    try {
        const searchFilter = req.query.search;
        const categoryFilter = req.query.category;
        const stateFilter = req.query.state;
        const districtFilter = req.query.district;
        const talukaFilter = req.query.taluka;
        const villageFilter = req.query.village;

        let query = { quantity: { $gt: 0 }, status: 'active' };
        if (categoryFilter && categoryFilter !== 'All') query.category = categoryFilter;
        if (stateFilter) query.state = { $regex: new RegExp(stateFilter, 'i') };
        if (districtFilter) query.district = { $regex: new RegExp(districtFilter, 'i') };
        if (talukaFilter) query.taluka = { $regex: new RegExp(talukaFilter, 'i') };
        if (villageFilter) query.village = { $regex: new RegExp(villageFilter, 'i') };

        let products = await Product.find(query)
            .populate('farmer', 'name mobile')
            .sort({ createdAt: -1 });

        // Filter out products with a null/deleted farmer
        products = products.filter(product => product.farmer);

        const acceptedOffers = await Offer.find({ buyer: req.session.user.id, status: 'accepted' })
            .populate('product')
            .populate('farmer', 'name mobile')
            .sort({ createdAt: -1 });

        const myOffers = await Offer.find({ buyer: req.session.user.id })
            .sort({ createdAt: -1 });

        res.render('buyer', {
            products,
            acceptedOffers,
            myOffers,
            locationData,
            user: req.session.user,
            selectedSearch: searchFilter || '',
            selectedCategory: categoryFilter || 'All',
            selectedState: stateFilter || '',
            selectedDistrict: districtFilter || '',
            selectedTaluka: talukaFilter || '',
            selectedVillage: villageFilter || ''
        });
    } catch (err) {
        console.error(err);
        res.render('buyer', {
            products: [],
            acceptedOffers: [],
            myOffers: [],
            locationData,
            user: req.session.user,
            selectedSearch: '',
            selectedCategory: 'All',
            selectedState: '',
            selectedDistrict: '',
            selectedTaluka: '',
            selectedVillage: ''
        });
    }
};

// ─── Delete Offer ─────────────────────────────────────────────────────────────
exports.deleteOffer = async (req, res) => {
    if (!req.session.user || !['farmer', 'buyer'].includes(req.session.user.role)) {
        return res.redirect('/');
    }

    try {
        const user = req.session.user;
        const query = { _id: req.params.id };

        if (user.role === 'farmer') {
            query.farmer = user.id;
        } else if (user.role === 'buyer') {
            query.buyer = user.id;
        } else {
            return res.redirect('/');
        }

        await Offer.findOneAndDelete(query);

        if (user.role === 'farmer') {
            res.redirect('/farmer');
        } else {
            res.redirect('/buyer');
        }
    } catch (err) {
        console.error(err);
        if (req.session.user && req.session.user.role === 'farmer') {
            res.redirect('/farmer');
        } else {
            res.redirect('/buyer');
        }
    }
};
