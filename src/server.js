const path = require('path');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const openApiValidator = require('express-openapi-validator');

const recipesRouter = require('./routes/recipes');
const categoriesRouter = require('./routes/categories');
const errorHandler = require('./middleware/errorHandler');

const PORT = process.env.PORT || 3000;
const openApiPath = path.join(__dirname, '..', 'openapi.yaml');
const openApiDocument = YAML.load(openApiPath);

const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));
app.get('/openapi.yaml', (_req, res) => {
  res.sendFile(openApiPath);
});

app.use(
  openApiValidator.middleware({
    apiSpec: openApiPath,
    validateRequests: true,
    validateResponses: false,
    ignorePaths: /\/api-docs|\/openapi\.yaml/,
  })
);

app.use('/recipes', recipesRouter);
app.use('/categories', categoriesRouter);

app.use((_req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Route not found' },
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Recipe API running at http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});
