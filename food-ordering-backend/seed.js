const mongoose = require('mongoose');
const Food = require('./models/Food');
require('dotenv').config();

// Connect to your MongoDB
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/food_ordering_db';

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB for seeding...'))
    .catch(err => console.error('MongoDB connection error:', err));

// Define your starter menu items
const starterFoods = [
    {
        name: "Classic Cheeseburger",
        description: "Beef patty with cheddar cheese, lettuce, and tomato.",
        price: 8.99
    },
    {
        name: "Margherita Pizza",
        description: "Wood-fired pizza with fresh mozzarella and basil.",
        price: 12.50
    },
    {
        name: "Spicy Chicken Tacos",
        description: "Three tacos with grilled chicken, salsa, and cilantro.",
        price: 9.99
    },
    {
        name: "French Fries",
        description: "Crispy golden shoestring fries.",
        price: 3.99
    }
];

// Function to insert the data
const seedDatabase = async () => {
    try {
        // Clear out any existing food items just in case
        await Food.deleteMany({});
        console.log('Cleared existing food data.');

        // Insert the new starter foods
        await Food.insertMany(starterFoods);
        console.log('Successfully added starter food items!');

        // Disconnect from the database
        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding database:', error);
        mongoose.connection.close();
    }
};

// Run the function
seedDatabase();