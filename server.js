// server.js
// Restaurant Menu Display API using Node.js + Express
// Serves static frontend (public/) and provides three GET endpoints on port 3000

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory menu data
const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza topped with tomato, fresh basil and mozzarella."
  },
  {
    id: 2,
    name: "Tandoori Chicken",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Juicy chicken marinated in spices and roasted in tandoor."
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Appetizer",
    price: 260,
    isVegetarian: true,
    description: "Cubes of paneer marinated and grilled with vegetables."
  },
  {
    id: 4,
    name: "Garlic Bread",
    category: "Appetizer",
    price: 150,
    isVegetarian: true,
    description: "Crispy bread topped with garlic butter and herbs."
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 120,
    isVegetarian: true,
    description: "Soft milk dumplings soaked in sweet saffron syrup."
  },
  {
    id: 6,
    name: "Butter Prawns",
    category: "Main Course",
    price: 480,
    isVegetarian: false,
    description: "Succulent prawns cooked in a creamy buttery sauce."
  }
];

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// GET /menu -> return all menu items
app.get('/menu', (req, res) => {
  res.json(menu);
});

// GET /menu/vegetarian -> return only vegetarian items
app.get('/menu/vegetarian', (req, res) => {
  const vegItems = menu.filter(item => item.isVegetarian === true);
  res.json(vegItems);
});

// GET /menu/categories -> return unique categories with item counts
app.get('/menu/categories', (req, res) => {
  const counts = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.keys(counts).map(name => ({
    name,
    itemCount: counts[name]
  }));

  res.json({ categories });
});

// Health / info route (optional)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', items: menu.length });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
  console.log('Endpoints: GET /menu  |  GET /menu/vegetarian  |  GET /menu/categories');
});
