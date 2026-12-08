
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/smart-krishi-bazar').then(async () => {
    const Product = require('../models/Product');
    const searchFilter = 'Tomato';
    let query = { quantity: { $gt: 0 } };
    query.name = { $regex: searchFilter, $options: 'i' };
    
    try {
        const results = await Product.find(query);
        console.log('Results length:', results.length);
    } catch(err) {
        console.error('ERROR:', err.message);
    }
    process.exit(0);
}).catch(console.error);
