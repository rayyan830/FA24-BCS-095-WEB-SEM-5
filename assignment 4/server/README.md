# Samsung Shop API – how to run

## What it needs
- **Node.js 18 or newer**
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (MongoDB Community Server; you can look at the data in MongoDB Compass)

The database `samsung_shop` is created automatically. On the first start the server inserts the 10 products into the `products` collection. Users and orders are saved in the `users` and `orders` collections.

## Run it
```
npm install     # first time only
npm start       # starts http://localhost:3000
```
Open **http://localhost:3000** for the shop, or call the API directly, e.g. **http://localhost:3000/api/products**.

`npm run seed` deletes the products and inserts the starting 10 again.

## Settings (optional environment variables)
| Variable | Default |
|---|---|
| `PORT` | `3000` |
| `MONGO_URL` | `mongodb://127.0.0.1:27017` |
| `DB_NAME` | `samsung_shop` |
| `JWT_SECRET` | `change-this-secret-in-production` (set your own outside class work) |

## Folder structure
```
server/
├── server.js            app setup, routes, 404 and error handlers, serves ../client
├── config.js            settings
├── db.js                MongoDB connection + first-time product seeding
├── seed.js / seed-data.js
├── middleware/
│   ├── logger.js        custom request logger
│   └── auth.js          JWT check (401 if missing/invalid)
└── routes/
    ├── products.js      GET /api/products, GET /api/products/:id
    ├── auth.js          POST /api/auth/register, POST /api/auth/login
    └── orders.js        POST /api/orders, GET /api/orders (login required)
```

## Quick API test (PowerShell)
```powershell
Invoke-RestMethod http://localhost:3000/api/products
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/auth/register -ContentType 'application/json' -Body '{"name":"Rayyan Javed","email":"rayyan@example.com","password":"secret123"}'
```
