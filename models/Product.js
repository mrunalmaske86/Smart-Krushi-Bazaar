const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Vegetables', 'Fruits', 'Grains', 'Dairy', 'Other']
    },
    price: {
        type: Number,
        min: 0
    },
    unit: {
        type: String,
        required: true,
        default: 'kg'
    },
    quantity: {
        type: Number,
        required: true,
        min: 0
    },
    state: {
        type: String,
        required: true,
        trim: true
    },
    district: {
        type: String,
        required: true,
        trim: true
    },
    taluka: {
        type: String,
        required: true,
        trim: true
    },
    village: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        default: null
    },
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Farmer',
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'sold'],
        default: 'active'
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 518400
    }
});

module.exports = mongoose.model('Product', productSchema);
