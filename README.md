# Recipe Web App

A simple web application built with **Node.js**, **Express**, and **EJS** that fetches random recipes (or category-based recipes) from [TheMealDB API](https://www.themealdb.com/).

Users can:

- View a random recipe on page load.
- Pick a category from a dropdown menu to see a random recipe in that category.
- See recipe details including name, image, category, area, ingredients, and instructions.

---

## Features

- **Random Recipe**: Loads a random recipe from TheMealDB.
- **Category Selection**: Dropdown menu lets you choose categories (e.g., Chicken, Seafood, Dessert).
- **Dynamic Recipes**: Each selection gives a random recipe from that category.
- **Ingredients & Instructions**: Formatted list of ingredients and step-by-step instructions.

---

## Tech Stack

- Node.js
- Express
- EJS
- Axios
- TheMealDB API

---

---

## Setup & Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/yourusername/recipe-web-app.git
   cd recipe-web-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   node index.js
   ```
4. Open in your browser at http://localhost:3000

---

## 🖼️ Screenshot

![Recipe Web App Screenshot](./recipe_app_thumb.png)

---

## API Reference

- **Random meal**  
  `https://www.themealdb.com/api/json/v1/1/random.php`

- **Categories list**  
  `https://www.themealdb.com/api/json/v1/1/list.php?c=list`

- **Filter by category**  
  `https://www.themealdb.com/api/json/v1/1/filter.php?c={CATEGORY_NAME}`

- **Meal lookup by ID**  
  `https://www.themealdb.com/api/json/v1/1/lookup.php?i={MEAL_ID}`

---

## Future Improvements

- Add search by ingredient.
- Add “next recipe” button.
- Save favorite recipes to local storage or a database.
- Deploy to Heroku, Render

---

## Acknowledgments

Thanks to TheMealDB for the free API.

[TheMealDB API](https://www.themealdb.com/api.php)
