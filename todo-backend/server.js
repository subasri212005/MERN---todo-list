const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/mern-app")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Schema
const todoSchema = new mongoose.Schema({
  title: String,
  description: String,
});

const Todo = mongoose.model("Todo", todoSchema);

// CREATE
app.post("/todos", async (req, res) => {
  const todo = new Todo(req.body);
  await todo.save();
  res.json(todo);
});

// READ
app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// UPDATE
app.put("/todos/:id", async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
app.delete("/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

// server start
app.listen(8000, () => {
  console.log("Server running on port 8000");
});