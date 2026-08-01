const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Food = require('./models/Food');
const Order = require('./models/Order');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
// Note: Create a .env file with your MONGO_URI, or replace the string below.
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/food_ordering_db';
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// ==========================================
// FOOD APIs
// ==========================================

// GET: Fetch all food items (For customer to select food)
app.get('/api/foods', async (req, res) => {
    try {
        const foods = await Food.find();
        res.json(foods);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Add a new food item (Admin utility)
app.post('/api/foods', async (req, res) => {
    try {
        const newFood = new Food(req.body);
        const savedFood = await newFood.save();
        res.status(201).json(savedFood);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ==========================================
// ORDER APIs
// ==========================================

// POST: Place a new order (Stores order and total amount)
app.post('/api/orders', async (req, res) => {
    try {
        const { items, totalAmount, customerName } = req.body;
        
        const newOrder = new Order({
            customerName,
            items,
            totalAmount
        });

        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET: Fetch order history
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find().sort({ orderDate: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});