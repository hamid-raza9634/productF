# Northstar Product Studio

A React + Vite product management dashboard connected to your existing Express API.

## Requirements
- Node.js 18+
- Your existing backend running at `http://localhost:3000`

## Run
```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## API mapping (backend remains unchanged)
- `GET /products` — fetch products
- `POST /products` — create product
- `PUT /products/:id` — update using MongoDB `_id`
- `DELETE /products/:id` — delete using the numeric custom `product.id`

The frontend intentionally sends `product.id` for DELETE because the supplied backend uses
`findOneAndDelete({ id: req.params.id })`.

## Configuration
The default API base URL is `http://localhost:3000`.
To change it, copy `.env.example` to `.env` and update `VITE_API_BASE_URL`.

## Notes
- The dashboard uses actual API data; it does not seed fake products.
- The latest product card uses the last item returned by the API because the schema has no
  createdAt field exposed in the supplied model.
- The backend must have CORS enabled and be reachable from the browser.
