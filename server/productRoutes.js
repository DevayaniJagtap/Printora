
const express = require("express");
const router = express.Router();
const Product = require("./Product");

router.get("/", async (req, res) => {
  try {
    const products = await Product.find({}).lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error("Product API error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
