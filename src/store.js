const { v4: uuidv4 } = require('uuid');

const CATEGORIES = [
  { id: 'breakfast', name: 'Breakfast' },
  { id: 'lunch', name: 'Lunch' },
  { id: 'dinner', name: 'Dinner' },
  { id: 'snack', name: 'Snack' },
  { id: 'dessert', name: 'Dessert' },
];

const recipes = new Map();
const ratings = new Map();

function seed() {
  const sample = {
    title: 'Oatmeal with berries',
    description: 'Quick and healthy breakfast',
    ingredients: [
      { name: 'oats', amount: 50, unit: 'g' },
      { name: 'milk', amount: 200, unit: 'ml' },
      { name: 'berries', amount: 100, unit: 'g' },
    ],
    steps: ['Boil milk', 'Add oats', 'Top with berries'],
    category: 'breakfast',
    prepTime: 10,
    servings: 2,
    difficulty: 'easy',
  };
  createRecipe(sample);
}

function computeAverageRating(recipeId) {
  const list = ratings.get(recipeId) || [];
  if (list.length === 0) return null;
  const sum = list.reduce((acc, r) => acc + r.score, 0);
  return Math.round((sum / list.length) * 10) / 10;
}

function toRecipe(recipe) {
  return {
    ...recipe,
    averageRating: computeAverageRating(recipe.id),
  };
}

function createRecipe(input) {
  const now = new Date().toISOString();
  const recipe = {
    id: uuidv4(),
    ...input,
    createdAt: now,
    updatedAt: now,
  };
  recipes.set(recipe.id, recipe);
  ratings.set(recipe.id, []);
  return toRecipe(recipe);
}

function getRecipe(id) {
  const recipe = recipes.get(id);
  return recipe ? toRecipe(recipe) : null;
}

function listRecipes(filters = {}) {
  let result = [...recipes.values()];
  if (filters.category) {
    result = result.filter((r) => r.category === filters.category);
  }
  if (filters.difficulty) {
    result = result.filter((r) => r.difficulty === filters.difficulty);
  }
  if (filters.maxTime) {
    result = result.filter((r) => r.prepTime <= filters.maxTime);
  }
  return result.map(toRecipe);
}

function searchRecipes({ q, category, maxTime }) {
  let result = [...recipes.values()];
  if (category) {
    result = result.filter((r) => r.category === category);
  }
  if (maxTime) {
    result = result.filter((r) => r.prepTime <= maxTime);
  }
  if (q) {
    const lower = q.toLowerCase();
    result = result.filter((r) => {
      const inTitle = r.title.toLowerCase().includes(lower);
      const inDesc = r.description.toLowerCase().includes(lower);
      const inIngredients = r.ingredients.some((i) =>
        i.name.toLowerCase().includes(lower)
      );
      return inTitle || inDesc || inIngredients;
    });
  }
  return result.map(toRecipe);
}

function updateRecipe(id, input) {
  const existing = recipes.get(id);
  if (!existing) return null;
  const updated = {
    ...existing,
    ...input,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  recipes.set(id, updated);
  return toRecipe(updated);
}

function deleteRecipe(id) {
  if (!recipes.has(id)) return false;
  recipes.delete(id);
  ratings.delete(id);
  return true;
}

function addRating(recipeId, { score, comment }) {
  if (!recipes.has(recipeId)) return null;
  const rating = {
    id: uuidv4(),
    recipeId,
    score,
    comment: comment || undefined,
    createdAt: new Date().toISOString(),
  };
  const list = ratings.get(recipeId);
  list.push(rating);
  return rating;
}

function listRatings(recipeId) {
  if (!recipes.has(recipeId)) return null;
  return [...(ratings.get(recipeId) || [])];
}

function listCategories() {
  return [...CATEGORIES];
}

seed();

module.exports = {
  createRecipe,
  getRecipe,
  listRecipes,
  searchRecipes,
  updateRecipe,
  deleteRecipe,
  addRating,
  listRatings,
  listCategories,
};
