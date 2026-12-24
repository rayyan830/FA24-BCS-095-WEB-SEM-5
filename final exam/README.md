# Lab Final – Samsung Shop served from Express and MongoDB

**Name:** Rayyan Javed
**Roll number:** FA24-BCS-095
**Course:** Web Technologies (CSC336) – Lab Final

## My personal numbers
| Number | Formula | Value |
|---|---|---|
| **N** | last two digits of FA24-BCS-095 | **95** |
| **P** (products seeded) | (N mod 5) + 8 = 0 + 8 | **8** |
| **S** (products per page) | (N mod 4) + 4 = 3 + 4 | **7** |
| **L** ("Low stock" below) | (N mod 6) + 2 = 5 + 2 | **7** |

The numbers are worked out in `config.js` from N, so changing N there changes P, S and L.

## About
My Assignment 2 Samsung Shop (same header, navigation, footer, colours, Inter font, Bootstrap 5 and product cards) now runs on **Node.js, Express, EJS and MongoDB (Mongoose)**. Products come from the database, the home page has search, category filter, sort and pagination, and there is an admin panel (login with a session) to add, edit and delete products.

## How to run
All the code is in the `final exam/` folder of my semester repository (open a terminal in that folder).

**Needs:** Node.js 18+ and MongoDB running (for example MongoDB Community Server on `mongodb://127.0.0.1:27017`).

1. Copy `.env.example` to `.env` and fill in the values:

   | Variable | Meaning | Example |
   |---|---|---|
   | `PORT` | port of the server (3000 if not set) | `3000` |
   | `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/samsung_shop_final` |
   | `ADMIN_PASSWORD` | password for `/admin/login` | your own password |
   | `SESSION_SECRET` | secret that signs the session cookie | a long random string |

2. Install, fill the database and start:
   ```
   npm install
   npm run seed
   npm start
   ```
3. Open **http://localhost:3000**. The admin panel is at **http://localhost:3000/admin/login**.

`npm run seed` deletes all products and inserts exactly P = 8, so it can be run again and again without duplicates.

## Routes
| Method | Route | What it does |
|---|---|---|
| GET | `/` | Home page: products from MongoDB with search `q`, `category`, `sort` (`newest`, `price_asc`, `price_desc`) and `page` (S = 7 per page) |
| GET | `/products/:id` | Product page (findById); invalid or unknown id shows the 404 page |
| GET | `/admin/login` | Admin login form |
| POST | `/admin/login` | Checks the password against `ADMIN_PASSWORD`; success sets `req.session.isAdmin`, failure shows the form again with 401 |
| POST | `/admin/logout` | Destroys the session on the server (admin only) |
| GET | `/admin` | Redirects to `/admin/products` (admin only) |
| GET | `/admin/products` | Table of all products with Edit and Delete buttons (admin only) |
| GET | `/admin/products/new` | Form to add a product (admin only) |
| POST | `/admin/products` | Creates a product; validation errors show the form again with 422 (admin only) |
| GET | `/admin/products/:id/edit` | Form to edit a product (admin only) |
| POST | `/admin/products/:id` | Updates with `findByIdAndUpdate` and `runValidators: true`; errors give 422 (admin only) |
| POST | `/admin/products/:id/delete` | Deletes a product (admin only) |
| any | anything else | Catch-all 404 page; unexpected errors show a generic 500 page |

`requireAdmin` (in `middleware/requireAdmin.js`) protects every `/admin` route except the login page. A visitor who is not logged in is redirected to `/admin/login` with the flash message "Please log in first".

## Files I added or changed (inside `final exam/` only)
| File | Change |
|---|---|
| `app.js` | **new** – Express app: EJS, `express.static`, urlencoded body, httpOnly session cookie, flash, routes, 404 handler and 4-parameter error handler |
| `db.js` | **new** – Mongoose connection with `MONGO_URI`, prints "Connected to MongoDB" or a clear message and stops |
| `config.js` | **new** – N, P, S and L from my roll number |
| `seed.js` | **new** – deletes all products and inserts P = 8 Samsung products |
| `models/Product.js` | **new** – Product schema (name, price, category, image, description, stock, timestamps) |
| `routes/shop.js` | **new** – home page (search, filter, sort, pagination) and product page |
| `routes/admin.js` | **new** – admin login, logout, product list, create, edit and delete |
| `middleware/requireAdmin.js` | **new** – lets only a logged-in admin through |
| `views/partials/header.ejs` | **new** – my Assignment 2 header (head, navigation, promo bar) as a partial; Account icon links to the admin login; Bootstrap and Inter now load from `/vendor/` |
| `views/partials/footer.ejs` | **new** – my Assignment 2 chat widget and footer as a partial |
| `views/partials/admin-bar.ejs` | **new** – admin bar with links, Logout button (only when logged in) and flash messages |
| `views/index.ejs` | **new** – converted from `index.html`; cards made by a loop, search form, labels and pagination |
| `views/product.ejs` | **new** – converted from `product.html`; data from the database |
| `views/404.ejs`, `views/500.ejs` | **new** – styled error pages |
| `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs` | **new** – admin pages in the same layout |
| `public/css/style.css` | **moved** from `css/` and **changed** – a "LAB FINAL" section added at the end (status pages, search form, stock labels, pagination, admin table and forms) |
| `public/images/*` | **moved** from `images/` (unchanged) |
| `public/vendor/` | **new** – Bootstrap 5.3.3 CSS and the Inter font files, served from `public/` instead of the CDN |
| `index.html`, `product.html` | **removed** – replaced by `views/index.ejs` and `views/product.ejs` |
| `package.json`, `package-lock.json` | **new** – dependencies and the `start` and `seed` scripts |
| `.env.example`, `.gitignore` | **new** – placeholder settings; `.env` and `node_modules/` are not committed |
| `README.md` | **changed** – this file |
| `FA24-BCS-095-final.pdf` | **new** – name and registration number, screenshots of every task, and the code of every task as text |
| `FA24-BCS-095(WEB).pdf` | **removed** – the old Assignment 2 PDF; the only PDF here is `FA24-BCS-095-final.pdf` |

## Security notes
- All text from users and the database is printed with the escaped EJS tag `<%= %>`, so a product named `<script>alert(1)</script>` shows as plain text and does not run.
- Search text is escaped before it is used in a regular expression, so a search for `(` does not crash the server.
- The session cookie is `httpOnly`; secrets live only in `.env`.

## AI tools used
- **Claude** (Anthropic) – used, as allowed in this exam, to help write and test the code. I reviewed the code and can explain every part.
