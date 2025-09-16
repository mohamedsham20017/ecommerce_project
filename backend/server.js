const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

const productsFile = path.join(DATA_DIR, 'products.json');
const cartFile = path.join(DATA_DIR, 'cart.json');

// Initialize sample products if missing
if (!fs.existsSync(productsFile)) {
  const sample = [
    {"id":"p1","name":"Wireless Headphones","price":59.99,"description":"Comfortable wireless headphones with 20h battery.","image":"/images/headphones.jpg"},
    {"id":"p2","name":"Smart Watch","price":129.99,"description":"Track activity & notifications.","image":"/images/watch.jpg"},
    {"id":"p3","name":"Bluetooth Speaker","price":39.99,"description":"Portable speaker with rich bass.","image":"/images/speaker.jpg"}
  ];
  fs.writeFileSync(productsFile, JSON.stringify(sample, null, 2));
}

if (!fs.existsSync(cartFile)) {
  fs.writeFileSync(cartFile, JSON.stringify({ items: [] }, null, 2));
}

function readJSON(file) { return JSON.parse(fs.readFileSync(file)); }
function writeJSON(file, obj) { fs.writeFileSync(file, JSON.stringify(obj, null, 2)); }

// Products endpoints
app.get('/api/products', (req, res) => {
  const products = readJSON(productsFile);
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const products = readJSON(productsFile);
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  res.json(p);
});

// Cart endpoints (simple single-cart demo)
app.get('/api/cart', (req, res) => {
  const cart = readJSON(cartFile);
  res.json(cart);
});

app.post('/api/cart/add', (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });
  const products = readJSON(productsFile);
  const prod = products.find(p => p.id === productId);
  if (!prod) return res.status(404).json({ error: 'Product not found' });
  const cart = readJSON(cartFile);
  const existing = cart.items.find(i => i.product.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.items.push({ product: prod, qty });
  }
  writeJSON(cartFile, cart);
  res.json(cart);
});

app.post('/api/cart/clear', (req, res) => {
  const cart = { items: [] };
  writeJSON(cartFile, cart);
  res.json(cart);
});

// Serve images (demo placeholders)
const imagesDir = path.join(__dirname, 'images');
if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir);
// create tiny placeholder files
const placeholders = {
  "headphones.jpg": "Headphones image placeholder",
  "watch.jpg": "Watch image placeholder",
  "speaker.jpg": "Speaker image placeholder"
};
for (const [fname, txt] of Object.entries(placeholders)) {
  const fp = path.join(imagesDir, fname);
  if (!fs.existsSync(fp)) fs.writeFileSync(fp, txt);
}
app.use('/images', express.static(imagesDir));

app.listen(PORT, () => console.log('Backend running on port', PORT));
