const Product = require("../models/Product");

exports.getDashboard = async (req, res) => {
  try {
    const products = await Product.find();

    const totalProducts = products.length;

    const totalQuantity = products.reduce(
      (sum, p) => sum + p.quantity,
      0
    );

    const lowStockItems = products.filter(
      (p) => p.quantity <= p.lowStockThreshold
    );

    res.json({
      totalProducts,
      totalQuantity,
      lowStockItems
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};