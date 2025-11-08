require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

// 🧠 In-memory data storage
let users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
];

// ✅ GET all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// ✅ GET user by ID
app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// ✅ CREATE user
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    email,
  };

  users.push(newUser);
  res.status(201).json({ message: "User created", user: newUser });
});

// ✅ UPDATE user
app.put("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = name || user.name;
  user.email = email || user.email;

  res.json({ message: "User updated", user });
});

// ✅ DELETE user
app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  const deletedUser = users.splice(index, 1);
  res.json({ message: "User deleted", user: deletedUser[0] });
});

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Welcome to Express In-Memory REST API 🚀");
});

module.exports = app; // 👈 Export app for testing
