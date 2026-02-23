# Marketplace SaaS

A full-stack Marketplace SaaS application built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Features

- **Authentication**: Secure user registration and login with JWT and HTTP-only cookies.
- **Product Management**: Create, read, update, and delete products (Vendor/Admin).
- **Order System**: Manage customer orders and tracking.
- **Vendor Dashboard**: Dedicated space for vendors to manage their listings and sales.
- **Admin Dashboard**: Comprehensive management tools for platform administrators.
- **Responsive Design**: Modern and clean UI built with Tailwind CSS and Framer Motion.

## 🛠️ Tech Stack

- **Frontend**: React, Redux Toolkit, React Router, Tailwind CSS, Axios, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JSON Web Token (JWT).
- **Tools**: Vite, Nodemon, Dotenv.

## 📁 Project Structure

```text
/
├── Client/         # Frontend React application (Vite)
└── Server/         # Backend Node.js API (Express)
```

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd MC
```

### 2. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd Server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.sample`:
   ```bash
   cp .env.sample .env
   ```
4. Update the variables in `.env` with your local settings.
5. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd Client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.sample`:
   ```bash
   cp .env.sample .env
   ```
4. Update `VITE_API_URL` if your backend is running on a different port.
5. Start the client:
   ```bash
   npm run dev
   ```

## 🔑 Environment Variables

### Server
- `PORT`: The port the server will run on (default: 5000).
- `MONGODB_URI`: Your MongoDB connection string.
- `JWT_SECRET`: Secret key for signing JWT tokens.
- `CORS_ORIGIN`: Allowed origin for CORS (e.g., http://localhost:5173).

### Client
- `VITE_API_URL`: The base URL for the backend API (e.g., http://localhost:5000/api).

## 📄 License
This project is licensed under the ISC License.
