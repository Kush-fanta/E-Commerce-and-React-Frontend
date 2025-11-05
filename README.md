# MERN E-Commerce Project

This is a complete full-stack MERN (MongoDB, Express, React, Node.js) project for a simple e-commerce platform. It features a RESTful backend API, a React frontend built with Vite, user authentication with JWT, a product catalog, a shopping cart, and an order history system.

## ✨ Features

* **Authentication:** Full user registration and login flow using JSON Web Tokens (JWT).
* **Protected Routes:** User-specific data (cart, orders) is protected and only accessible when logged in.
* **Product Catalog:** Fetches and displays a grid of products from the backend API.
* **Shopping Cart:** Full cart functionality (Add, Remove, Update Quantity) managed with React Context.
* **Checkout:** Users can "check out" their cart, which creates a new order in the database and clears the cart.
* **Order History:** Users can view a list of their past orders.
* **Backend API:** A clean, RESTful API built with Express and Mongoose.
* **Database Seeder:** A script to automatically populate (and destroy) the database with sample product data.

---

## 🚀 Tech Stack

### Backend (`ecommerce-api`)

* **Node.js:** JavaScript runtime environment
* **Express:** Web framework for Node.js
* **MongoDB:** NoSQL database
* **Mongoose:** Object Data Modeling (ODM) library for MongoDB
* **JWT (jsonwebtoken):** For user authentication
* **bcryptjs:** For password hashing
* **dotenv:** For managing environment variables
* **colors:** For styling console output (in seeder script)

### Frontend (`ecommerce-client`)

* **React:** JavaScript library for building user interfaces
* **Vite:** Frontend build tool
* **React Router:** For client-side routing and navigation
* **React Context API:** For global state management (Auth & Cart)
* **Axios:** Promise-based HTTP client for making API requests
* **Vite Proxy:** For proxying API requests to the backend in development

---

## 🛠️ Setup and Installation

Follow these steps to get the project running locally.

### Prerequisites

* **Node.js** (v18 or later)
* **MongoDB:** A MongoDB Atlas account (for a cloud database) or a local MongoDB server.

### 1. Backend Setup (`ecommerce-api`)

1.  **Navigate to the backend directory:**
    ```bash
    cd ecommerce-api
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create the `.env` file:**
    Create a file named `.env` in the root of the `ecommerce-api` directory and add the following, replacing the placeholders with your own values:

    ```ini
    # Your MongoDB connection string (get this from MongoDB Atlas)
    MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/ecommerceDB?retryWrites=true&w=majority

    # A strong, random string for signing JWTs
    JWT_SECRET=your_jwt_secret_key_12345
    ```

4.  **Populate the Database:**
    Run the seeder script to add the sample products to your database.
    ```bash
    npm run data:import
    ```
    *Note: You can clear the products and orders later by running `npm run data:destroy`.*

5.  **Start the backend server:**
    ```bash
    npm run dev
    ```
    The API server should now be running on `http://localhost:5000`.

### 2. Frontend Setup (`ecommerce-client`)

1.  **Open a new terminal** and navigate to the frontend directory:
    ```bash
    cd ecommerce-client
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the frontend dev server:**
    ```bash
    npm run dev
    ```
    The React app should now be running on `http://localhost:5173` (or another port if 5173 is busy).

The `vite.config.js` file is already configured to proxy API requests from `/api` to your backend at `http://localhost:5000`, so everything should work together seamlessly.

---

## 📜 Available Scripts

### Backend (`ecommerce-api`)

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts the backend server with `nodemon` for auto-reloading. |
| `npm run start` | Starts the backend server in production mode. |
| `npm run data:import` | Clears and re-populates the database with sample products. |
| `npm run data:destroy` | Clears all products and orders from the database. |

### Frontend (`ecommerce-client`)

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the app for production. |
| `npm run preview` | Previews the production build locally. |

---

## Endpoints (API Reference)

All `/api/cart` and `/api/orders` routes are protected and require a valid JWT to be sent in the `Authorization` header.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **Auth** | | |
| `POST` | `/api/auth/register` | Register a new user. |
| `POST` | `/api/auth/login` | Log in a user and get a JWT. |
| **Products** | | |
| `GET` | `/api/products` | Get all products. |
| `GET` | `/api/products/:id` | Get a single product by its ID. |
| **Cart** | | |
| `GET` | `/api/cart` | Get the logged-in user's cart. |
| `POST` | `/api/cart` | Add an item to the cart. (Body: `{ productId, quantity }`) |
| `PUT` | `/api/cart/:productId` | Update the quantity of an item in the cart. (Body: `{ quantity }`) |
| `DELETE` | `/api/cart/:productId`| Remove an item from the cart. |
| **Orders** | | |
| `POST` | `/api/orders` | Create a new order (checkout). |
| `GET` | `/api/orders` | Get the logged-in user's order history. |