# 🛒 E‑Commerce Website
A simple full‑stack shopping cart app built for **Vibe Commerce** screening. Add, remove, and checkout items with a clean React UI and a Node/Express backend.

---

## 🚀 Tech Stack

* **Frontend:** React (Vite)
* **Backend:** Node.js + Express
* **Database:** MongoDB


---

## 📦 Features

✅ Product grid

✅ Add / Remove items from cart

✅ View cart total and update quantity

✅ Mock checkout form (name, email) → receipt modal

✅ Responsive UI

✅ Product image upload support

[![Screenshot-2025-11-07-184252.png](https://i.postimg.cc/5y9G38hp/Screenshot-2025-11-07-184252.png)](https://postimg.cc/5YGn9QNF)


[![Screenshot-2025-11-07-184412.png](https://i.postimg.cc/PrPV5fTj/Screenshot-2025-11-07-184412.png)](https://postimg.cc/ZCzxfSW7)

[![Screenshot-2025-11-07-184501.png](https://i.postimg.cc/SRjdRVFS/Screenshot-2025-11-07-184501.png)](https://postimg.cc/rRXxY1w3)

[![Screenshot-2025-11-07-184509.png](https://i.postimg.cc/3Rfjspyq/Screenshot-2025-11-07-184509.png)](https://postimg.cc/JDJBJs53)
---

## 🧩 API Endpoints

| Method     | Endpoint               | Description                             |
| ---------- | ---------------------- | --------------------------------------- |
| **GET**    | `/api/products`        | Get all mock products                   |
| **POST**   | `/api/cart`            | Add item to cart `{productId, qty}`     |
| **DELETE** | `/api/cart/:id`        | Remove item from cart                   |
| **GET**    | `/api/cart`            | Get all cart items + total              |
| **POST**   | `/api/checkout`        | Create mock receipt (total + timestamp) |


## ⚙️ Setup

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Then open **[http://localhost:5173](http://localhost:5173)** and start shopping!



