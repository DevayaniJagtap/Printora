
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Product = require("./Product");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Printora Express server is running!"
  });
});

// GET all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({}).lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error("Get products error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products"
    });
  }
});

// GET product by slug
app.get("/api/products/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    // Validate product slug
    if (!slug || !/^[a-zA-Z0-9-]+$/.test(slug)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product slug"
      });
    }

    const product = await Product.findOne({ slug }).lean();

    // Check whether product exists
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error("Get product error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product"
    });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Start server after connecting to MongoDB
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Express server running on http://localhost:${PORT}`);
      console.log("MongoDB connected successfully!");
      console.log("Health API: http://localhost:5000/api/health");
      console.log("All Products API: http://localhost:5000/api/products");
      console.log(
        "Single Product API: http://localhost:5000/api/products/:slug"
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
