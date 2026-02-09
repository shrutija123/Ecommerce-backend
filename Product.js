const mongoose = require('mongoose');

module.exports = mongoose.model('Product', new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  description: String
}, { timestamps: true }));
