const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const methodOverride = require('method-override');
const http = require('http');
const socketIo = require('socket.io');

// Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Socket.io Setup
const server = http.createServer(app);
const io = socketIo(server);
app.set('io', io);

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/smart-krishi-bazar')
.then(() => {
    console.log("Connected to MongoDB successfully!");
}).catch(err => {
    console.error("MongoDB connection error:", err);
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'krishi_bazar_secret_key',
    resave: false,
    saveUninitialized: false
}));

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to pass user session to views
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// Use Routes
app.use('/', authRoutes);
app.use('/', productRoutes);

// Landing page
app.get('/', (req, res) => {
    if (req.session.user) {
        if (req.session.user.role === 'farmer') return res.redirect('/farmer');
        if (req.session.user.role === 'buyer') return res.redirect('/buyer');
    }
    let successMsg = null;
    let oldMobile = null;
    if (req.query.success === 'registered') {
        successMsg = 'Account created successfully. Please login with your mobile number.';
        oldMobile = req.query.mobile;
    }
    res.render('index', { error: null, success: successMsg, oldMobile: oldMobile });
});

// Start Server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
