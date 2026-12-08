const Farmer = require('../models/Farmer');
const Buyer = require('../models/Buyer');

exports.getSignup = (req, res) => {
    res.render('signup', { error: null, oldInput: {} });
};

exports.postSignup = async (req, res) => {
    try {
        const { name, mobile, password, confirm_password, role, location } = req.body;
        
        if (password !== confirm_password) {
            return res.render('signup', { error: 'Passwords do not match', oldInput: { name, mobile, role, location } });
        }

        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobile)) {
            return res.render('signup', { error: 'Please enter a valid 10-digit mobile number', oldInput: { name, mobile, role, location } });
        }

        // Check if user already exists in either collection
        const existingFarmer = await Farmer.findOne({ mobile });
        const existingBuyer = await Buyer.findOne({ mobile });

        if (existingFarmer || existingBuyer) {
            return res.render('signup', { error: 'Mobile number is already registered', oldInput: { name, mobile, role, location } });
        }

        if (role === 'farmer') {
            const farmer = new Farmer({ name, mobile, password, location });
            await farmer.save();
        } else if (role === 'buyer') {
            const buyer = new Buyer({ name, mobile, password, location });
            await buyer.save();
        } else {
             return res.render('signup', { error: 'Invalid role selected', oldInput: { name, mobile, role, location } });
        }
        
        res.redirect(`/?success=registered&mobile=${mobile}`);
    } catch (err) {
        console.error(err);
        res.render('signup', { error: err.message || 'An error occurred during signup', oldInput: { name: req.body.name, mobile: req.body.mobile, role: req.body.role, location: req.body.location } });
    }
};

exports.postLogin = async (req, res) => {
    try {
        const { mobile, password } = req.body;
        
        let user = await Farmer.findOne({ mobile });
        let role = 'farmer';

        if (!user) {
            user = await Buyer.findOne({ mobile });
            role = 'buyer';
        }

        if (!user) {
            return res.render('index', { error: 'Invalid mobile number or password', success: null, oldMobile: mobile });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.render('index', { error: 'Invalid mobile number or password', success: null, oldMobile: mobile });
        }

        req.session.user = { id: user._id, name: user.name, role: role };
        
        if (role === 'farmer') {
            res.redirect('/farmer');
        } else {
            res.redirect('/buyer');
        }
    } catch (err) {
        console.error(err);
        res.render('index', { error: 'An error occurred during login', success: null, oldMobile: req.body.mobile });
    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/');
};
