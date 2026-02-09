const Cart = require('../models/Cart');

exports.addItem = async (req, res) => {
  const cart = await Cart.findOneAndUpdate(
    { user: req.user.id },
    { $push: { items: req.body } },
    { upsert: true, new: true }
  );

  res.json(cart);
};

exports.getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });
  res.json(cart);
};
