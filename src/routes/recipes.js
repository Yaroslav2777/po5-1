const express = require('express');
const store = require('../store');
const { AppError } = require('../utils/errors');
const { parsePagination, paginate } = require('../utils/pagination');

const router = express.Router();

router.get('/search', (req, res, next) => {
  try {
    const { page, limit } = parsePagination(req.query);
    const maxTime = req.query.maxTime ? parseInt(req.query.maxTime, 10) : undefined;
    const items = store.searchRecipes({
      q: req.query.q,
      category: req.query.category,
      maxTime,
    });
    res.json(paginate(items, page, limit));
  } catch (err) {
    next(err);
  }
});

router.get('/', (req, res, next) => {
  try {
    const { page, limit } = parsePagination(req.query);
    const maxTime = req.query.maxTime ? parseInt(req.query.maxTime, 10) : undefined;
    const items = store.listRecipes({
      category: req.query.category,
      difficulty: req.query.difficulty,
      maxTime,
    });
    res.json(paginate(items, page, limit));
  } catch (err) {
    next(err);
  }
});

router.post('/', (req, res, next) => {
  try {
    const recipe = store.createRecipe(req.body);
    res.status(201).json({ data: recipe });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const recipe = store.getRecipe(req.params.id);
    if (!recipe) {
      throw new AppError('NOT_FOUND', 'Recipe not found', 404);
    }
    res.json({ data: recipe });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const recipe = store.updateRecipe(req.params.id, req.body);
    if (!recipe) {
      throw new AppError('NOT_FOUND', 'Recipe not found', 404);
    }
    res.json({ data: recipe });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const deleted = store.deleteRecipe(req.params.id);
    if (!deleted) {
      throw new AppError('NOT_FOUND', 'Recipe not found', 404);
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.get('/:id/ratings', (req, res, next) => {
  try {
    const list = store.listRatings(req.params.id);
    if (list === null) {
      throw new AppError('NOT_FOUND', 'Recipe not found', 404);
    }
    const { page, limit } = parsePagination(req.query);
    res.json(paginate(list, page, limit));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/ratings', (req, res, next) => {
  try {
    const rating = store.addRating(req.params.id, req.body);
    if (!rating) {
      throw new AppError('NOT_FOUND', 'Recipe not found', 404);
    }
    res.status(201).json({ data: rating });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
