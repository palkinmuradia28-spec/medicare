const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

// Demo product data based on the products in your index.html.
// In a real project, move this data into a database.
const products = [
  { id: 1, name: "Paracetamol 500mg", brand: "Cipla", category: "Medicines", price: 40 },
  { id: 2, name: "Vitamin C Tablets", brand: "HealthPlus", category: "Healthcare", price: 180 },
  { id: 3, name: "Multivitamin Tablets", brand: "WellLife", category: "Wellness", price: 299 },
  { id: 4, name: "Digital Thermometer", brand: "DrCare", category: "Medical Devices", price: 225 },
  { id: 5, name: "Blood Pressure Monitor", brand: "HealthCare", category: "Healthcare", price: 1299 },
  { id: 6, name: "Glucose Monitoring Kit", brand: "GlucoCare", category: "Medical Devices", price: 899 },
  { id: 7, name: "Nebulizer", brand: "Respira", category: "Medical Devices", price: 1499 },
  { id: 8, name: "Pulse Oximeter", brand: "PulseCare", category: "Medical Devices", price: 699 }
];

// Demo-only in-memory storage. Data resets whenever the server restarts.
let cart = [];
const subscribers = new Set();

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "MediCare backend is running" });
});

// Get all products, or filter by search/category.
app.get("/api/products", (req, res) => {
  const search = (req.query.search || "").toLowerCase().trim();
  const category = (req.query.category || "").toLowerCase().trim();

  const result = products.filter((product) => {
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search);

    const matchesCategory =
      !category || product.category.toLowerCase() === category;

    return matchesSearch && matchesCategory;
  });

  res.json({ count: result.length, products: result });
});

// Add an item to the demo cart.
app.post("/api/cart", (req, res) => {
  const productId = Number(req.body.productId);
  const quantity = Number(req.body.quantity || 1);

  if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "A valid productId and quantity are required." });
  }

  const product = products.find((item) => item.id === productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity
    });
  }

  res.status(201).json({
    message: `${product.name} added to cart`,
    cart,
    itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  });
});

// View the cart.
app.get("/api/cart", (req, res) => {
  res.json({
    cart,
    itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  });
});

// Empty the demo cart.
app.delete("/api/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared", cart: [], itemCount: 0, total: 0 });
});

// Validate the sample coupon.
app.post("/api/coupon/validate", (req, res) => {
  const code = String(req.body.code || "").trim().toUpperCase();

  if (code !== "HEALTH30") {
    return res.status(400).json({ valid: false, message: "Invalid coupon code." });
  }

  res.json({
    valid: true,
    code: "HEALTH30",
    discountPercent: 30,
    message: "Coupon HEALTH30 is valid for this demo."
  });
});

// Save newsletter subscriptions in memory for this demo.
app.post("/api/newsletter", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  if (subscribers.has(email)) {
    return res.status(409).json({ message: "This email is already subscribed." });
  }

  subscribers.add(email);
  res.status(201).json({ message: "Thank you for subscribing!" });
});

// Serve the HTML file.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`MediCare server running at http://localhost:${PORT}`);
});
