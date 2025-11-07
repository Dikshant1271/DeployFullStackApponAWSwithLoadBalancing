const express = require("express");
const Todo = require("../models/todo");

const router = express.Router();

// GET all todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// POST add todo
router.post("/", async (req, res) => {
  const newTodo = new Todo({ task: req.body.task });
  await newTodo.save();
  res.json({ message: "Todo added successfully!" });
});

module.exports = router;
