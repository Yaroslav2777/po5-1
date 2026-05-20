# AI Session — генерація OpenAPI специфікації

## Мета сесії

Створити початкову OpenAPI 3.0 специфікацію для **Recipe Management API** (Варіант 1) згідно з вимогами практичної роботи.

## Промпт до AI

```
Створи OpenAPI 3.0 YAML для Recipe Management API з такими ендпоінтами:
- GET/POST /recipes (пагінація, фільтри category, difficulty, maxTime)
- GET/PUT/DELETE /recipes/{id}
- GET /recipes/search?q&category&maxTime
- POST/GET /recipes/{id}/ratings (оцінка 1-5)
- GET /categories

Схема Recipe: title, description, ingredients[{name,amount,unit}],
steps[], category enum (breakfast/lunch/dinner/snack/dessert),
prepTime, servings, difficulty (easy/medium/hard).

Формати відповідей:
- список: { data, meta: { total, page, limit, totalPages } }
- один ресурс: { data: {...} }
- помилка: { error: { code, message } }

Вкажи всі HTTP статус-коди та схеми валідації.
```

## Результат AI

AI згенерував базову структуру `openapi.yaml`:

- `info`, `servers`, `tags`
- усі `paths` з operationId
- `components/schemas` для Recipe, Rating, Category, пагінації та помилок
- `components/responses` для 400, 404, 422
- параметри `page`, `limit` для list-ендпоінтів

## Ручні доопрацювання після AI

1. Додано `averageRating` у схему `Recipe` для зручності клієнта.
2. Уточнено `minLength` / `minimum` для валідації полів.
3. Додано `422` для помилок валідації тіла запиту.
4. Узгоджено `format: uuid` для `id` у path-параметрах.
5. Перевірено відповідність реалізації Express та тестами curl.

## Висновок

AI прискорив створення повної специфікації (~80% структури). Фінальна версія `openapi.yaml` перевірена вручну та синхронізована з кодом сервера та `express-openapi-validator`.
