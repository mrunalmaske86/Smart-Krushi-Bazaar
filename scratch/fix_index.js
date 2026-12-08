const mongoose = require('mongoose');

async function dropIndex() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/smart-krishi-bazar');
        const collection = mongoose.connection.collection('products');
        await collection.dropIndex('createdAt_1');
        console.log("Dropped old index. Recreating with 6-day expiration...");
        await mongoose.disconnect();
    } catch (err) {
        console.log("Index didn't exist or error:", err.message);
    }
}

dropIndex();
