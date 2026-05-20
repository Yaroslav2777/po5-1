# Recipe Management API

RESTful API для керування рецептами (Варіант 1). Специфікація OpenAPI 3.0, валідація запитів, пагінація, Swagger UI.

## Вимоги

- Node.js 18+

## Запуск

```bash
npm install
npm start
```

Сервер: **http://localhost:3000**

## Swagger UI

Після запуску відкрийте:

**http://localhost:3000/api-docs**

Сира специфікація: **http://localhost:3000/openapi.yaml**

## Ендпоінти

| Метод | Шлях | Опис |
|-------|------|------|
| GET | `/recipes` | Список рецептів (фільтри, пагінація) |
| POST | `/recipes` | Створити рецепт |
| GET | `/recipes/:id` | Деталі рецепту |
| PUT | `/recipes/:id` | Оновити рецепт |
| DELETE | `/recipes/:id` | Видалити рецепт |
| GET | `/recipes/search` | Пошук рецептів |
| GET | `/recipes/:id/ratings` | Оцінки рецепту |
| POST | `/recipes/:id/ratings` | Додати оцінку (1–5) |
| GET | `/categories` | Список категорій |

## Формат відповідей

**Список:** `{ "data": [...], "meta": { "total", "page", "limit", "totalPages" } }`

**Один ресурс:** `{ "data": { ... } }`

**Помилка:** `{ "error": { "code": "NOT_FOUND", "message": "..." } }`

---

## curl-приклади

Базовий URL: `http://localhost:3000`

### 1. Список рецептів (з фільтрами та пагінацією)

```bash
curl -s "http://localhost:3000/recipes?page=1&limit=10&category=breakfast&difficulty=easy&maxTime=30"
```

### 2. Створити рецепт

```bash
curl -s -X POST http://localhost:3000/recipes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Pancakes\",\"description\":\"Fluffy pancakes\",\"ingredients\":[{\"name\":\"flour\",\"amount\":200,\"unit\":\"g\"},{\"name\":\"milk\",\"amount\":300,\"unit\":\"ml\"}],\"steps\":[\"Mix ingredients\",\"Fry on pan\"],\"category\":\"breakfast\",\"prepTime\":20,\"servings\":4,\"difficulty\":\"easy\"}"
```

Збережіть `id` з відповіді для наступних запитів (`RECIPE_ID`).

### 3. Отримати рецепт за ID

```bash
curl -s http://localhost:3000/recipes/RECIPE_ID
```

### 4. Оновити рецепт

```bash
curl -s -X PUT http://localhost:3000/recipes/RECIPE_ID \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Pancakes deluxe\",\"description\":\"Extra fluffy\",\"ingredients\":[{\"name\":\"flour\",\"amount\":200,\"unit\":\"g\"}],\"steps\":[\"Mix\",\"Fry\"],\"category\":\"breakfast\",\"prepTime\":25,\"servings\":4,\"difficulty\":\"medium\"}"
```

### 5. Видалити рецепт

```bash
curl -s -X DELETE http://localhost:3000/recipes/RECIPE_ID -w "\nHTTP %{http_code}\n"
```

Очікується **HTTP 204** без тіла.

### 6. Пошук рецептів

```bash
curl -s "http://localhost:3000/recipes/search?q=oat&category=breakfast&maxTime=30&page=1&limit=20"
```

### 7. Додати оцінку рецепту

```bash
curl -s -X POST http://localhost:3000/recipes/RECIPE_ID/ratings \
  -H "Content-Type: application/json" \
  -d "{\"score\":5,\"comment\":\"Delicious!\"}"
```

### 8. Список оцінок рецепту

```bash
curl -s "http://localhost:3000/recipes/RECIPE_ID/ratings?page=1&limit=20"
```

### 9. Список категорій

```bash
curl -s "http://localhost:3000/categories?page=1&limit=20"
```

### 10. Помилка валідації (приклад)

```bash
curl -s -X POST http://localhost:3000/recipes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"\"}"
```

Очікується **400** з `{ "error": { "code": "...", "message": "..." } }`.

### 11. Рецепт не знайдено

```bash
curl -s http://localhost:3000/recipes/00000000-0000-4000-8000-000000000000
```

Очікується **404** з `code: NOT_FOUND`.

---

## Структура проєкту

```
openapi.yaml          # OpenAPI 3.0 специфікація
ai-session.md         # Документація AI-генерації spec
src/
  server.js           # Express + Swagger UI + валідація
  store.js            # In-memory сховище
  routes/
  middleware/
  utils/
```

## Технології

- **Express** — HTTP сервер
- **express-openapi-validator** — валідація за `openapi.yaml`
- **swagger-ui-express** — Swagger UI
- **yamljs** — завантаження OpenAPI для UI

Дані зберігаються в пам’яті (перезапуск сервера скидає зміни, крім seed-рецепту).
