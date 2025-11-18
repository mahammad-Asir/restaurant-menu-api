Here is your **README in plain text format** exactly as you asked — no markdown formatting, no code blocks, just clean text you can paste directly into README.md:

---

## README (TEXT VERSION)

Spice & Hearth — Restaurant Menu Display API

1. About the Restaurant
   Spice & Hearth is a cozy, modern Indian-fusion restaurant offering comforting classics and creative plates. We serve a mix of small plates, hearty mains and sweet desserts, made fresh daily.

2. Project Description
   This project is a Restaurant Menu Display API built with Node.js and Express. It also includes a simple frontend webpage that fetches and displays menu items.
   Technologies used: Node.js, Express.js, HTML, CSS, JavaScript (fetch API).

3. Menu Categories Available
   Appetizer
   Main Course
   Dessert

4. Project Structure
   menu-display-api/
   public/
   index.html
   styles.css
   .gitignore
   package.json
   README.md
   server.js

5. API Documentation

Endpoint: GET /menu
Method: GET
Description: Returns a JSON array containing all menu items.
Sample Response:
[
{
"id": 1,
"name": "Margherita Pizza",
"category": "Main Course",
"price": 350,
"isVegetarian": true,
"description": "Classic pizza topped with tomato, fresh basil and mozzarella."
}
]

Endpoint: GET /menu/vegetarian
Method: GET
Description: Returns only menu items where isVegetarian is true.
Sample Response:
[
{
"id": 1,
"name": "Margherita Pizza",
"category": "Main Course",
"price": 350,
"isVegetarian": true,
"description": "Classic pizza topped with tomato, fresh basil and mozzarella."
}
]

Endpoint: GET /menu/categories
Method: GET
Description: Returns a list of unique menu categories with item counts.
Sample Response:
{
"categories": [
{ "name": "Appetizer", "itemCount": 2 },
{ "name": "Main Course", "itemCount": 3 },
{ "name": "Dessert", "itemCount": 1 }
]
}

6. Installation & Setup Instructions

Step 1: Clone the repository
git clone <YOUR_REPOSITORY_URL>
cd menu-display-api

Step 2: Install dependencies
npm install

Step 3: Start the server
npm start
or (development mode)
npm run dev

Step 4: Open in the browser
Frontend: [http://localhost:3000/](http://localhost:3000/)
API Endpoints:
[http://localhost:3000/menu](http://localhost:3000/menu)
[http://localhost:3000/menu/vegetarian](http://localhost:3000/menu/vegetarian)
[http://localhost:3000/menu/categories](http://localhost:3000/menu/categories)

7. Features
   • Node.js + Express backend
   • Three API endpoints
   • In-memory menu data
   • Frontend fetches menu data dynamically
   • Vegetarian items include a Veg badge
   • Clean layout with basic CSS
   • Error handling included

8. GitHub Repository Link
   Paste your link here:
   

9. Author
mahammad asir
   

---
