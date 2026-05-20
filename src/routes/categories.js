const express = require('express');
const store = require('../store');
const { parsePagination, paginate } = require('../utils/pagination');

const router = express.Router();

router.get('/', (req, res) => {
  const { page, limit } = parsePagination(req.query);
  const items = store.listCategories();
  res.json(paginate(items, page, limit));
});

module.exports = router;
