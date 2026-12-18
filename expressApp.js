import express from 'express';

const app = express();
const PORT = 4000;

// Middleware to read JSON data sent in the request body.
app.use(express.json());

// Initial grocery items (Part A uses an array, not MongoDB).
let items = [
  { id: 1, name: 'Basmati Rice', category: 'Grains', unit: '1 kg', price: 120, stock: 50 },
  { id: 2, name: 'Toor Dal', category: 'Pulses', unit: '1 kg', price: 160, stock: 0 },
  { id: 3, name: 'Butter', category: 'Dairy', unit: '100 g', price: 56, stock: 30 }
];

// Q1. HTML routes
app.get('/', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Neighbourhood Grocery Store</title></head>
      <body>
        <h1>Welcome to Neighbourhood Grocery Store</h1>
        <p>Fresh groceries at affordable prices.</p>
        <p>Use the /items route to view available items.</p>
      </body>
    </html>
  `);
});

app.get('/timings', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Store Timings</title></head>
      <body>
        <h1>Neighbourhood Grocery Store</h1>
        <p>Opening Hours: Monday to Saturday, 9:00 AM to 9:00 PM</p>
        <p>Sunday: 10:00 AM to 2:00 PM</p>
      </body>
    </html>
  `);
});

// Q2. JSON routes. Keep /items/low-stock before /items/:id.
app.get('/items', (req, res) => {
  res.status(200).json(items);
});

app.get('/items/low-stock', (req, res) => {
  const lowStockItems = items.filter((item) => item.stock < 10);
  res.status(200).json(lowStockItems);
});

app.get('/items/:id', (req, res) => {
  const itemId = Number(req.params.id);
  const item = items.find((currentItem) => currentItem.id === itemId);

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  res.status(200).json(item);
});

// Q3. Add a new item.
app.post('/items', (req, res) => {
  const { id, name, category, unit, price, stock } = req.body;

  if (
    id === undefined || name === undefined || category === undefined ||
    unit === undefined || price === undefined || stock === undefined ||
    name === '' || category === '' || unit === '' ||
    typeof price !== 'number' || price <= 0
  ) {
    return res.status(400).json({ message: 'All fields are required and price must be a positive number' });
  }

  if (items.some((item) => item.id === Number(id))) {
    return res.status(409).json({ message: 'An item with this ID already exists' });
  }

  const newItem = { id: Number(id), name, category, unit, price, stock: Number(stock) };
  items.push(newItem);
  res.status(201).json({ message: 'Item added successfully', item: newItem });
});

// Update item details without changing its ID.
app.put('/items/:id', (req, res) => {
  const itemId = Number(req.params.id);
  const item = items.find((currentItem) => currentItem.id === itemId);

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  const { id, ...updatedDetails } = req.body;
  Object.assign(item, updatedDetails, { id: itemId });
  res.status(200).json({ message: 'Item updated successfully', item });
});

// Delete an item.
app.delete('/items/:id', (req, res) => {
  const itemId = Number(req.params.id);
  const itemIndex = items.findIndex((currentItem) => currentItem.id === itemId);

  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Item not found' });
  }

  const deletedItem = items.splice(itemIndex, 1)[0];
  res.status(200).json({ message: 'Item deleted successfully', item: deletedItem });
});

// Q4. Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error-handling middleware: invalid JSON -> 400; other errors -> 500.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
