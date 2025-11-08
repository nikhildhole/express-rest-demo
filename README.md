# 🚀 Express REST API (In-Memory CRUD)

A simple RESTful API built with **Express.js**, demonstrating full CRUD operations (Create, Read, Update, Delete) using **in-memory storage** (RAM).
This project is ideal for beginners learning REST APIs, Docker, and Node.js basics.

---

## 📁 Folder Structure

```
express-rest-demo/
│
├── 📄 index.js           # Main server file
├── app.js                 # Express app (for test imports)
├── 📄 package.json       # Project dependencies & scripts
├── 📄 Dockerfile         # Docker build configuration
├── .env              # Environment variables (e.g. PORT)
├── tests/
│   ├── unit/
│   │   └── users.unit.test.js
│   └── integration/
│       └── users.integration.test.js
├── 📄 .gitignore         # Files ignored by Git
└── 📘 README.md          # Project documentation
```

---

## ⚙️ Installation & Setup

### 🧩 Prerequisites

- [Node.js](https://nodejs.org/) v22+
- [Docker](https://www.docker.com/) (optional, for containerization)

### 🧰 Local Setup

```bash
# Clone repository
git clone https://github.com/nikhildhole/express-rest-demo.git

# Navigate into project
cd express-rest-demo

# Install dependencies
npm install

# Run the server in development mode
npm run dev

# OR run normally
npm start
```

> Server runs at: **[http://localhost:3000](http://localhost:3000)**

---

## 📘 API Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/api/users`     | Get all users     |
| GET    | `/api/users/:id` | Get a user by ID  |
| POST   | `/api/users`     | Create a new user |
| PUT    | `/api/users/:id` | Update a user     |
| DELETE | `/api/users/:id` | Delete a user     |

---

## 🧠 Example Data Model

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

## 💻 API Testing with cURL

Below are example `curl` commands you can copy-paste to test each route.

---

### 🟢 1. Get all users

```bash
curl -X GET http://localhost:3000/api/users
```

**Response**

```json
[
  { "id": 1, "name": "John Doe", "email": "john@example.com" },
  { "id": 2, "name": "Jane Smith", "email": "jane@example.com" }
]
```

---

### 🟢 2. Get a user by ID

```bash
curl -X GET http://localhost:3000/api/users/1
```

**Response**

```json
{ "id": 1, "name": "John Doe", "email": "john@example.com" }
```

---

### 🟡 3. Create a new user

```bash
curl -X POST http://localhost:3000/api/users \
-H "Content-Type: application/json" \
-d '{"name": "Alice", "email": "alice@example.com"}'
```

**Response**

```json
{
  "message": "User created",
  "user": { "id": 3, "name": "Alice", "email": "alice@example.com" }
}
```

---

### 🟠 4. Update a user

```bash
curl -X PUT http://localhost:3000/api/users/1 \
-H "Content-Type: application/json" \
-d '{"name": "Johnny Updated", "email": "johnny@example.com"}'
```

**Response**

```json
{
  "message": "User updated",
  "user": { "id": 1, "name": "Johnny Updated", "email": "johnny@example.com" }
}
```

---

### 🔴 5. Delete a user

```bash
curl -X DELETE http://localhost:3000/api/users/2
```

**Response**

```json
{
  "message": "User deleted",
  "user": { "id": 2, "name": "Jane Smith", "email": "jane@example.com" }
}
```

---

## 🐳 Docker Setup

### Build Docker Image

```bash
docker build -t yourusername/express-rest-demo .
```

### Run Container

```bash
docker run -d -p 3000:3000 yourusername/express-rest-demo
```

### Access API

Visit:
👉 [http://localhost:3000/api/users](http://localhost:3000/api/users)

---
