import express from "express";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;
const API_URL = "https://www.themealdb.com/api/json/v1/1/random.php";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const result = await axios.get(API_URL);
    const meal = result.data.meals[0];

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${1}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure?.trim() || ""} ${ingredient.trim()}`);
      }
    }

    res.render("index.ejs", {
      recipe: meal.strMeal,
      area: meal.strArea,
      category: meal.strCategory,
      instructions: meal.strInstructions,
      thumb: meal.strMealThumb,
      ingredients,
      selectedCategory: "",
    });
  } catch (error) {
    console.error("Failed to fetch recipe:", error.message);
    res
      .status(500)
      .render("index", { error: "Could not load a recipe right now." });
  }
});

app.get("/category", async (req, res) => {
  try {
    const selectedCategory = req.query.category || "";

    const categoryResult = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
    );

    const meals = categoryResult.data.meals;
    const randomMeal = meals[Math.floor(Math.random() * meals.length)];

    const mealResult = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${randomMeal.idMeal}`
    );
    const meal = mealResult.data.meals[0];

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const meas = meal[`strMeasure${i}`];
      if (ing && ing.trim()) {
        ingredients.push(`${(meas || "").trim()} ${ing.trim()}`.trim());
      }
    }

    res.render("index.ejs", {
      recipe: meal.strMeal,
      area: meal.strArea,
      category: meal.strCategory,
      instructions: meal.strInstructions,
      thumb: meal.strMealThumb,
      ingredients,
      selectedCategory,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).render("index", { error: "Could not load recipe." });
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
