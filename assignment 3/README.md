# Assignment 3 – Making It Interactive: Cart, Validation and Live Data

**Name:** Rayyan Javed
**Roll number:** FA24-BCS-095

## Reference site
Same reference site as Assignment 2 (Samsung – https://www.samsung.com/).

## What I built
The static Samsung Shop pages from Assignment 2 (with the midterm header and checkout) now work with plain JavaScript, no framework.

| Requirement | Where |
|---|---|
| **Add to Cart** updates the cart count in the header and adds the item to an in-memory cart array | `js/cart.js`, `js/products.js`, `js/product.js` |
| **Cart page** lists the cart, changes quantity (+ / − / type a number), removes items and shows a running total, re-rendered with `map`, `filter` and `reduce` | `cart.html`, `js/cart-page.js`, `js/cart.js` |
| **Checkout form** (name, email, phone, address, city) checked with regular expressions; invalid email or phone shows a clear error and blocks submission | `checkout.html`, `js/checkout.js` |
| **Products from JSON**: the product grid and the product page are built from `products.json`, loaded with the Fetch API (`async`/`await`) | `products.json`, `js/products.js`, `js/product.js` |

### How the cart works
- The cart is an array of `{ id, name, price, image, qty }` in `js/cart.js`.
- `addToCart`, `setQuantity` (uses `map`) and `removeFromCart` (uses `filter`) change the array; `cartItemCount` and `cartTotal` use `reduce`.
- The array is also saved in `localStorage`, so the same cart is still there when you open `cart.html` or `checkout.html`.

### Regular expressions used
| Field | Regex | Example of a valid value |
|---|---|---|
| Name | `/^[A-Za-z][A-Za-z .'-]{2,49}$/` | `Rayyan Javed` |
| Email | `/^[\w.+-]+@[A-Za-z\d-]+(\.[A-Za-z\d-]+)*\.[A-Za-z]{2,}$/` | `name@example.com` |
| Phone | `/^03\d{2}-?\d{7}$/` | `0321-4567890` |
| Address | `/^(?=.*[A-Za-z])[A-Za-z\d\s,.#/-]{8,120}$/` | `House 12, Johar Town` |

## Files
```
assignment 3/
├── index.html        product grid (rendered from products.json)
├── product.html      product detail page (product.html?id=1 … 10)
├── cart.html         cart page
├── checkout.html     checkout form with regex validation
├── products.json     the 10 products
├── css/style.css
├── js/
│   ├── cart.js       shared cart (array + localStorage + header badge)
│   ├── products.js   fetch products.json and build the grid
│   ├── product.js    fetch products.json and show one product
│   ├── cart-page.js  cart page rendering (map / reduce)
│   └── checkout.js   regex validation and order summary
├── images/
└── Assignment3_Rayyan_Javed_FA24-BCS-095.pdf   completion PDF
```

## How to run
`fetch()` does not work when a page is opened directly from disk (`file://`), so serve the folder:
- **VS Code:** right-click `index.html` → **Open with Live Server** (or click **Go Live**), or
- **Terminal:** `npx serve .` and open the address it prints.

## AI use disclosure
Built with help from Claude (Anthropic), as allowed by my instructor. I reviewed and tested the code.
