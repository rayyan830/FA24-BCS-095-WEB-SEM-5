# Assignment 4 – A Real Backend: API, Database and Login

**Name:** Rayyan Javed
**Roll number:** FA24-BCS-095

## Reference site
Same reference site as Assignment 2 (Samsung – https://www.samsung.com/).

## Stack
- **Backend:** Node.js + Express (`server/`)
- **Database:** MongoDB (database `samsung_shop`, collections `products`, `users`, `orders`)
- **Auth:** passwords hashed with **bcrypt** (`bcryptjs`), token-based login with **JWT** (`jsonwebtoken`)
- **Frontend:** my Assignment 3 pages (`client/`), now calling the API with `fetch` instead of reading `products.json`

## REST API
| Method | Route | Auth | Success | Errors |
|---|---|---|---|---|
| GET | `/api/products` | – | 200 list of products from MongoDB | 500 |
| GET | `/api/products/:id` | – | 200 one product | 400 bad id, 404 not found |
| POST | `/api/auth/register` | – | 201 account created + token | 400 invalid input, 409 email already used |
| POST | `/api/auth/login` | – | 200 token | 400 missing fields, 401 wrong email/password |
| POST | `/api/orders` | **Bearer token** | 201 order saved for the logged-in user | 400 empty/invalid cart, 401 not logged in |
| GET | `/api/orders` | **Bearer token** | 200 my orders | 401 |
| any | other `/api/...` | – | – | 404 JSON error |

Bad JSON in a request body returns **400**; unexpected server errors return **500**.

### Custom middleware
1. `server/middleware/logger.js` – request logger: prints time, method, URL, status code and duration for every request.
2. `server/middleware/auth.js` – auth check: reads `Authorization: Bearer <token>`, verifies the JWT and puts the user on `req.user`; otherwise answers **401**. It protects `/api/orders`.

### Security notes
- Passwords are stored only as bcrypt hashes (`passwordHash`), never as plain text.
- Order prices are taken from the database, not from the browser, so a user cannot change the price.

## Frontend changes (from Assignment 3)
- `products.json` removed; `js/products.js` and `js/product.js` call `GET /api/products` and `GET /api/products/:id`.
- New `login.html` and `register.html` (`js/auth.js`); the token is saved in `localStorage` and the header shows "Hi, name / Log out".
- `checkout.html` sends the cart to `POST /api/orders` with the token. Not logged in → the page asks you to log in.

## How to run
See [`server/README.md`](server/README.md). Short version:
```
cd "assignment 4/server"
npm install
npm start
```
Then open **http://localhost:3000** (MongoDB must be running on `mongodb://127.0.0.1:27017`).

## Files
```
assignment 4/
├── server/        Express API (see server/README.md)
├── client/        frontend pages served by the server
├── README.md
└── Assignment4_Rayyan_Javed_FA24-BCS-095.pdf   completion PDF
```

## AI use disclosure
Built with help from Claude (Anthropic), as allowed by my instructor. I reviewed and tested the code.
