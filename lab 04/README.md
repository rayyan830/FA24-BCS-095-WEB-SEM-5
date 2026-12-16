# Lab 4 – Your First API Endpoint

**Name:** Rayyan Javed
**Roll number:** FA24-BCS-095

A minimal **Express** server with exactly one route, `GET /api/products`, which returns a hardcoded array of 6 Samsung products as JSON with status **200**. The page `public/index.html` uses `fetch()` to call that endpoint and renders the list.

## Run
```
npm install
npm start
```
- Page: http://localhost:4000
- Raw JSON: http://localhost:4000/api/products

## Files
| File | What it is |
|---|---|
| `server.js` | Express server with the one route |
| `public/index.html` | Page that fetches `/api/products` and shows the products |
| `package.json` | Dependencies (`express`) and the `npm start` script |
| `Lab4_Rayyan_Javed_FA24-BCS-095.pdf` | Completion PDF |
