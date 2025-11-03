# NNPTUD-S5
## Category feature (added)
Added Category model and CRUD (soft-delete). Files added:
- models/category.model.js
- controllers/category.controller.js
- routes/category.routes.js

### API (example)
- POST /categories  { name }
- GET /categories
- GET /categories/:id
- PUT /categories/:id { name }
- DELETE /categories/:id  (soft delete -> sets isDelete = true)

### How to wire into existing app (example)
In your app.js/server.js, add:
```js
const categoryRoutes = require('./routes/category.routes');
app.use('/categories', categoryRoutes);
```
Make sure Mongoose is connected and `utils/getNextSequence.js` and `models/counter.model.js` are present (they are added).

Người nộp: Nguyễn Tấn Thiên - 2011064307
