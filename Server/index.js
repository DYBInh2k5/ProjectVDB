const express = require('express');

const cors = require('cors')

    // Allow local Angular dev servers on any port
    var corsOptions = {
      origin: '*',
      optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
    };
		const app = express();
		app.use(cors(corsOptions));
		app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Thêm in-memory store và route CRUD ---
let items = [
  { 
    id: 'id1', 
    name: 'iPhone 15 Pro', 
    description: 'Flagship smartphone with A17 Pro chip',
    price: 999,
    quantity: 50,
    status: 'in-stock',
    category: 'Smartphones',
    brand: 'Apple',
    sku: 'IPH15PRO-001',
    imageUrl: 'https://via.placeholder.com/150',
    originalPrice: 1099,
    discount: 10,
    supplier: 'Apple Inc',
    cost: 700,
    profit: 299,
    minStock: 10,
    maxStock: 100,
    warehouse: 'Warehouse A',
    viewCount: 1234,
    soldCount: 45,
    rating: 4.8,
    reviewCount: 156,
    tags: ['hot', 'new', 'bestseller'],
    featured: true,
    available: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  { 
    id: 'id2', 
    name: 'Samsung Galaxy S24', 
    description: 'Latest Android flagship with AI features',
    price: 899,
    quantity: 0,
    status: 'out-of-stock',
    category: 'Smartphones',
    brand: 'Samsung',
    sku: 'SGS24-001',
    imageUrl: 'https://via.placeholder.com/150',
    originalPrice: 999,
    discount: 10,
    supplier: 'Samsung Electronics',
    cost: 600,
    profit: 299,
    minStock: 10,
    maxStock: 100,
    warehouse: 'Warehouse B',
    viewCount: 890,
    soldCount: 38,
    rating: 4.6,
    reviewCount: 98,
    tags: ['new', 'android'],
    featured: false,
    available: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

app.route('/api/items').get((req, res) => {
  console.log('GET /api/items');
  res.json(items);
});

app.route('/api/insert').post((req, res) => {
  console.log('POST /api/insert', req.body);
  const body = req.body;
  
  // Validation
  if (!body || !body.id || !body.name) {
    return res.status(400).json({ error: 'id and name are required' });
  }
  
  if (body.price && (isNaN(body.price) || body.price < 0)) {
    return res.status(400).json({ error: 'price must be a positive number' });
  }
  
  if (body.quantity && (isNaN(body.quantity) || body.quantity < 0)) {
    return res.status(400).json({ error: 'quantity must be a positive number' });
  }
  
  if (body.rating && (isNaN(body.rating) || body.rating < 0 || body.rating > 5)) {
    return res.status(400).json({ error: 'rating must be between 0 and 5' });
  }
  
  // Check duplicate ID
  if (items.find(i => i.id === body.id)) {
    return res.status(400).json({ error: 'Item with this ID already exists' });
  }
  
  const newItem = {
    id: body.id,
    name: body.name,
    description: body.description || '',
    price: Number(body.price) || 0,
    quantity: Number(body.quantity) || 0,
    status: body.status || 'in-stock',
    category: body.category || '',
    brand: body.brand || '',
    sku: body.sku || '',
    imageUrl: body.imageUrl || '',
    originalPrice: Number(body.originalPrice) || 0,
    discount: Number(body.discount) || 0,
    supplier: body.supplier || '',
    cost: Number(body.cost) || 0,
    profit: Number(body.profit) || 0,
    minStock: Number(body.minStock) || 0,
    maxStock: Number(body.maxStock) || 0,
    warehouse: body.warehouse || '',
    viewCount: Number(body.viewCount) || 0,
    soldCount: Number(body.soldCount) || 0,
    rating: Number(body.rating) || 0,
    reviewCount: Number(body.reviewCount) || 0,
    tags: Array.isArray(body.tags) ? body.tags : [],
    featured: Boolean(body.featured),
    available: body.available !== false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  items.push(newItem);
  res.status(201).json(newItem);
});

app.route('/api/items/:id').put((req, res) => {
  const id = req.params.id;
  const body = req.body;
  
  // Validation
  if (!body || !body.name) {
    return res.status(400).json({ error: 'name is required' });
  }
  
  if (body.price && (isNaN(body.price) || body.price < 0)) {
    return res.status(400).json({ error: 'price must be a positive number' });
  }
  
  if (body.quantity && (isNaN(body.quantity) || body.quantity < 0)) {
    return res.status(400).json({ error: 'quantity must be a positive number' });
  }
  
  if (body.rating && (isNaN(body.rating) || body.rating < 0 || body.rating > 5)) {
    return res.status(400).json({ error: 'rating must be between 0 and 5' });
  }
  
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  
  // Update with validation
  const updatedItem = {
    ...items[idx],
    name: body.name,
    description: body.description !== undefined ? body.description : items[idx].description,
    price: body.price !== undefined ? Number(body.price) : items[idx].price,
    quantity: body.quantity !== undefined ? Number(body.quantity) : items[idx].quantity,
    status: body.status || items[idx].status,
    category: body.category !== undefined ? body.category : items[idx].category,
    brand: body.brand !== undefined ? body.brand : items[idx].brand,
    sku: body.sku !== undefined ? body.sku : items[idx].sku,
    imageUrl: body.imageUrl !== undefined ? body.imageUrl : items[idx].imageUrl,
    originalPrice: body.originalPrice !== undefined ? Number(body.originalPrice) : items[idx].originalPrice,
    discount: body.discount !== undefined ? Number(body.discount) : items[idx].discount,
    supplier: body.supplier !== undefined ? body.supplier : items[idx].supplier,
    cost: body.cost !== undefined ? Number(body.cost) : items[idx].cost,
    profit: body.profit !== undefined ? Number(body.profit) : items[idx].profit,
    minStock: body.minStock !== undefined ? Number(body.minStock) : items[idx].minStock,
    maxStock: body.maxStock !== undefined ? Number(body.maxStock) : items[idx].maxStock,
    warehouse: body.warehouse !== undefined ? body.warehouse : items[idx].warehouse,
    viewCount: body.viewCount !== undefined ? Number(body.viewCount) : items[idx].viewCount,
    soldCount: body.soldCount !== undefined ? Number(body.soldCount) : items[idx].soldCount,
    rating: body.rating !== undefined ? Number(body.rating) : items[idx].rating,
    reviewCount: body.reviewCount !== undefined ? Number(body.reviewCount) : items[idx].reviewCount,
    tags: body.tags !== undefined ? (Array.isArray(body.tags) ? body.tags : []) : items[idx].tags,
    featured: body.featured !== undefined ? Boolean(body.featured) : items[idx].featured,
    available: body.available !== undefined ? Boolean(body.available) : items[idx].available,
    updatedAt: new Date().toISOString()
  };
  
  items[idx] = updatedItem;
  res.json(updatedItem);
});

app.route('/api/items/:id').delete((req, res) => {
  const id = req.params.id;
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  const removed = items.splice(idx, 1);
  res.json({ success: true, removed: removed[0] });
});
		
		
		app.listen(8000, () => {
			console.log('Server started!');
		  });
