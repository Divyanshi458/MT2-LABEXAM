// Run these commands in mongosh, in the given order.

// Database and collection setup (run once).
use groceryDB

db.items.insertMany([
  { id: 1, name: 'Basmati Rice', category: 'Grains', unit: '1 kg', price: 120, stock: 50 },
  { id: 2, name: 'Toor Dal', category: 'Pulses', unit: '1 kg', price: 160, stock: 0 },
  { id: 3, name: 'Butter', category: 'Dairy', unit: '100 g', price: 56, stock: 30 },
  { id: 4, name: 'Milk', category: 'Dairy', unit: '1 litre', price: 62, stock: 25 },
  { id: 5, name: 'Wheat Flour', category: 'Grains', unit: '5 kg', price: 240, stock: 0 },
  { id: 6, name: 'Sugar', category: 'Staples', unit: '1 kg', price: 48, stock: 35 }
]);

// Q5. Insert Paneer and display all Dairy items.
db.items.insertOne({
  id: 7,
  name: 'Paneer',
  category: 'Dairy',
  unit: '200 g',
  price: 85,
  stock: 20
});
db.items.find({ category: 'Dairy' });

// Q6. Display name and price for items priced between 50 and 130 (inclusive).
db.items.find(
  { price: { $gte: 50, $lte: 130 } },
  { _id: 0, name: 1, price: 1 }
);

// Q7. Find in-stock Grains and Staples, sorted by price (low to high).
db.items.find({
  category: { $in: ['Grains', 'Staples'] },
  stock: { $gte: 1 }
}).sort({ price: 1 });

// Q8. Increase the price of every Dairy item by 3.
db.items.updateMany(
  { category: 'Dairy' },
  { $inc: { price: 3 } }
);

// Add the tag "fresh" to item id 4 without creating duplicate tags.
db.items.updateOne(
  { id: 4 },
  { $addToSet: { tags: 'fresh' } }
);

// Q9. Perform all four stock operations in one bulkWrite() call.
db.items.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: 'Cooking Oil',
        category: 'Staples',
        unit: '1 litre',
        price: 150,
        stock: 25
      }
    }
  },
  {
    updateOne: {
      filter: { id: 1 },
      update: { $inc: { stock: -5 } }
    }
  },
  {
    updateOne: {
      filter: { id: 50 },
      update: { $set: { id: 50, price: 99 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { stock: 0 }
    }
  }
]);

// Display the final collection after Q9.
db.items.find();
