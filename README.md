# supply-based-management-system.
# Supply Based Management System (SBMS) 📦

A lightweight, web-based Supply Chain Management portal designed for **Suppliers** to register, manage inventory, and list products for a marketplace. This project simulates a real-world supplier portal with authentication and local data persistence.

## 🚀 Features

- **Supplier Authentication:** Secure Login and Signup system for suppliers.
- **Inventory Management:** Suppliers can add new products with details like:
  - Product Name & Price
  - Raw Material Source
  - Manufacturing Unit
- **Live Dashboard:** Real-time table view of listed products.
- **Data Persistence:** Uses `localStorage` and `sessionStorage` to keep data saved even after page refresh.
- **Responsive UI:** Clean, Amazon-inspired design using CSS.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure.
- **CSS3:** Custom styling and responsive layout.
- **JavaScript (ES6):** Logic for authentication, data handling, and DOM manipulation.
- **LocalStorage:** Browser-based database for storing supplier and product info.

## 📂 Project Structure

```text
├── supplier-auth.html   # Login & Signup Page
├── supplier.html        # Supplier Dashboard & Product Entry
├── README.md            # Project Documentation
└── images/              # Assets (Logos, icons)
