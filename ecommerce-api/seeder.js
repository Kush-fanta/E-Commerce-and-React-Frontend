require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const products = require('./data/products');
const colors = require('colors');

const Product = require('./models/Product');
const User = require('./models/User'); 
const Order = require('./models/Order');


connectDB();

const importData = async () => {
  try {

    await Order.deleteMany();
    await Product.deleteMany();
    await Product.insertMany(products);

    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}