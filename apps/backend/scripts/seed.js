require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.argv[2] || process.env.MONGO_URI;

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: { type: String, select: false },
  role: { type: String, default: 'user' },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  sku: String,
  imageUrl: String,
  isActive: Boolean,
  createdBy: mongoose.Schema.Types.ObjectId,
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);

const products = [
  { name: 'Wireless Noise-Cancelling Headphones', description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.', price: 299.99, category: 'Electronics', stock: 45, sku: 'ELEC-001', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
  { name: 'Mechanical Keyboard RGB', description: 'Tenkeyless mechanical keyboard with Cherry MX switches and full RGB backlighting.', price: 129.99, category: 'Electronics', stock: 30, sku: 'ELEC-002', imageUrl: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400' },
  { name: '4K Ultra HD Monitor 27"', description: '27-inch 4K IPS display with 144Hz refresh rate and HDR600 support.', price: 549.00, category: 'Electronics', stock: 12, sku: 'ELEC-003', imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400' },
  { name: 'Ergonomic Office Chair', description: 'Fully adjustable ergonomic chair with lumbar support, breathable mesh back, and armrests.', price: 449.00, category: 'Furniture', stock: 18, sku: 'FURN-001', imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400' },
  { name: 'Standing Desk 160cm', description: 'Electric height-adjustable standing desk with memory presets and cable management.', price: 699.00, category: 'Furniture', stock: 8, sku: 'FURN-002', imageUrl: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400' },
  { name: 'Running Shoes Pro X', description: 'Lightweight performance running shoes with responsive foam cushioning and breathable upper.', price: 119.95, category: 'Footwear', stock: 64, sku: 'FOOT-001', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
  { name: 'Leather Casual Sneakers', description: 'Premium full-grain leather sneakers with memory foam insole. Available in multiple colors.', price: 89.95, category: 'Footwear', stock: 50, sku: 'FOOT-002', imageUrl: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400' },
  { name: 'Stainless Steel Water Bottle 1L', description: 'Double-wall vacuum insulated bottle. Keeps drinks cold 24h and hot 12h. BPA-free.', price: 34.99, category: 'Kitchen', stock: 120, sku: 'KTCH-001', imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400' },
  { name: 'Non-Stick Cookware Set 10pc', description: 'Premium 10-piece non-stick cookware set with tempered glass lids. Dishwasher safe.', price: 189.99, category: 'Kitchen', stock: 22, sku: 'KTCH-002', imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400' },
  { name: 'JavaScript: The Good Parts', description: 'Essential guide to the best features of JavaScript by Douglas Crockford.', price: 24.99, category: 'Books', stock: 75, sku: 'BOOK-001', imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' },
  { name: 'Clean Code', description: 'A handbook of agile software craftsmanship by Robert C. Martin. Must-read for developers.', price: 39.99, category: 'Books', stock: 55, sku: 'BOOK-002', imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400' },
  { name: 'Yoga Mat Premium 6mm', description: 'Eco-friendly non-slip yoga mat with alignment lines and carry strap.', price: 59.95, category: 'Sports', stock: 40, sku: 'SPRT-001', imageUrl: 'https://images.unsplash.com/photo-1601925228881-8e5a0022601d?w=400' },
  { name: 'Adjustable Dumbbell Set 5-25kg', description: 'Space-saving adjustable dumbbells with quick-select dial mechanism. Replaces 9 pairs.', price: 349.00, category: 'Sports', stock: 15, sku: 'SPRT-002', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400' },
  { name: 'Backpack 30L Waterproof', description: 'Durable 30L hiking backpack with laptop compartment, rain cover and USB charging port.', price: 79.99, category: 'Bags', stock: 35, sku: 'BAGS-001', imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
  { name: 'Leather Wallet Slim', description: 'Genuine leather slim bifold wallet with RFID blocking. Holds up to 8 cards.', price: 45.00, category: 'Accessories', stock: 90, sku: 'ACCS-001', imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400' },
  { name: 'Smartwatch Series 5', description: 'Fitness smartwatch with heart rate monitor, GPS, sleep tracking and 7-day battery.', price: 199.99, category: 'Electronics', stock: 28, sku: 'ELEC-004', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  { name: 'Portable Bluetooth Speaker', description: 'IPX7 waterproof Bluetooth 5.0 speaker with 360° sound and 20-hour playtime.', price: 89.99, category: 'Electronics', stock: 42, sku: 'ELEC-005', imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400' },
  { name: 'Scented Candle Set 3pc', description: 'Hand-poured soy wax candles in lavender, vanilla and cedarwood. 45-hour burn each.', price: 39.95, category: 'Home Decor', stock: 60, sku: 'DECO-001', imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
  { name: 'Ceramic Coffee Mug 350ml', description: 'Handcrafted ceramic mug with minimalist design. Microwave and dishwasher safe.', price: 18.99, category: 'Kitchen', stock: 100, sku: 'KTCH-003', imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400' },
  { name: 'Sunglasses Polarized UV400', description: 'Lightweight polarized sunglasses with UV400 protection and scratch-resistant lenses.', price: 64.99, category: 'Accessories', stock: 55, sku: 'ACCS-002', imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', isActive: true },
  { name: 'Pour-Over Coffee Kit', description: 'Glass dripper, reusable filter, carafe and scale for a cleaner morning brew.', price: 84.50, category: 'Kitchen', stock: 31, sku: 'KTCH-004', imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400' },
  { name: 'Minimal Desk Lamp', description: 'Dimmable LED desk lamp with warm and cool modes for focused work.', price: 72.00, category: 'Home Decor', stock: 44, sku: 'DECO-002', imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400' },
  { name: 'Travel Packing Cubes 6pc', description: 'Lightweight luggage organizers for cleaner packing and faster unpacking.', price: 32.99, category: 'Travel', stock: 76, sku: 'TRVL-001', imageUrl: 'https://images.unsplash.com/photo-1553531889-e6cf4d692b1b?w=400' },
  { name: 'Daily Facial Cleanser', description: 'Gentle gel cleanser with aloe and green tea for everyday skincare.', price: 18.50, category: 'Beauty', stock: 83, sku: 'BTY-001', imageUrl: 'https://images.unsplash.com/photo-1556228724-4b7f16346c86?w=400' },
  { name: 'Cotton Oversized Hoodie', description: 'Heavyweight cotton fleece hoodie with a relaxed fit and ribbed cuffs.', price: 68.00, category: 'Apparel', stock: 52, sku: 'APRL-001', imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400' },
  { name: 'Pet Grooming Brush', description: 'Self-cleaning slicker brush for reducing shedding and keeping coats smooth.', price: 21.99, category: 'Pets', stock: 67, sku: 'PETS-001', imageUrl: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400' },
  { name: 'Portable Car Vacuum', description: 'Compact high-suction vacuum with washable filter and crevice attachments.', price: 54.99, category: 'Automotive', stock: 26, sku: 'AUTO-001', imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=400' },
  { name: 'Watercolor Paint Set', description: 'Artist-grade watercolor palette with 36 colors and travel brush.', price: 46.00, category: 'Art Supplies', stock: 39, sku: 'ART-001', imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400' },
  { name: 'USB-C Docking Station', description: 'Seven-port aluminum hub with HDMI, ethernet, card reader and power delivery.', price: 94.99, category: 'Electronics', stock: 34, sku: 'ELEC-006', imageUrl: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400' },
  { name: 'Compact Mirrorless Camera', description: 'Travel-friendly mirrorless camera with 24MP sensor, 4K video and kit lens.', price: 849.00, category: 'Electronics', stock: 11, sku: 'ELEC-007', imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400' },
  { name: 'Wi-Fi 6 Mesh Router', description: 'Tri-band mesh router with fast whole-home coverage and simple app setup.', price: 249.99, category: 'Electronics', stock: 24, sku: 'ELEC-008', imageUrl: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=400' },
  { name: 'Portable SSD 2TB', description: 'Pocket-size external SSD with USB-C transfer speeds up to 1050 MB/s.', price: 179.99, category: 'Electronics', stock: 38, sku: 'ELEC-009', imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400' },
  { name: 'Wireless Charging Stand', description: 'Fast Qi charging stand for phone, earbuds and smartwatch nightstand setups.', price: 59.99, category: 'Electronics', stock: 58, sku: 'ELEC-010', imageUrl: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=400' },
  { name: 'Action Camera 4K', description: 'Waterproof 4K action camera with image stabilization and two batteries.', price: 229.00, category: 'Electronics', stock: 19, sku: 'ELEC-011', imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400' },
  { name: 'Noise-Isolating Earbuds', description: 'True wireless earbuds with adaptive ANC, transparency mode and compact case.', price: 149.99, category: 'Electronics', stock: 46, sku: 'ELEC-012', imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400' },
  { name: 'Smart Home Security Camera', description: 'Indoor/outdoor security camera with night vision, motion alerts and two-way audio.', price: 129.00, category: 'Electronics', stock: 33, sku: 'ELEC-013', imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400' },
  { name: 'Tablet Pro 11"', description: 'Slim tablet with high-refresh display, stylus support and all-day battery life.', price: 699.00, category: 'Electronics', stock: 17, sku: 'ELEC-014', imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400' },
  { name: 'Gaming Mouse Lightweight', description: 'Ultra-light wireless gaming mouse with low-latency sensor and programmable buttons.', price: 79.99, category: 'Electronics', stock: 41, sku: 'ELEC-015', imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400' },
  { name: 'Herb Garden Starter Kit', description: 'Indoor herb kit with basil, mint, cilantro seeds, pots and plant markers.', price: 27.50, category: 'Garden', stock: 48, sku: 'GARD-001', imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400' },
];

async function seed() {
  console.log(`Connecting to: ${MONGO_URI}`);
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  // Create or find demo user
  let user = await User.findOne({ email: 'demo@productstore.com' });
  if (!user) {
    const hash = await bcrypt.hash('demo1234', 12);
    user = await User.create({ name: 'Demo User', email: 'demo@productstore.com', password: hash, role: 'user' });
    console.log('Created demo user: demo@productstore.com / demo1234');
  } else {
    console.log('Demo user already exists');
  }

  // Clear existing products
  const existing = await Product.countDocuments();
  if (existing > 0) {
    await Product.deleteMany({});
    console.log(`Removed ${existing} existing products`);
  }

  // Insert demo products
  const docs = products.map((p) => ({ ...p, isActive: p.isActive !== false, createdBy: user._id }));
  await Product.insertMany(docs);
  console.log(`Seeded ${docs.length} products`);

  await mongoose.disconnect();
  console.log('Done.');
}

seed().catch((err) => { console.error(err.message); process.exit(1); });
