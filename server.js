const express = require("express");
const app = express();
app.use(express.json());

let todos = [];
let nextId = 1;

// Validation helper
function validate(body, { partial = false } = {}) {
  const { title, completed } = body;
  if (!partial || title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return "title is required and must be a non-empty string";
    }
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    return "completed must be a boolean";
  }
  return null;
}

// CREATE
app.post("/todos", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  const todo = {
    id: nextId++,
    title: req.body.title.trim(),
    completed: req.body.completed ?? false,
  };
  todos.push(todo);
  res.status(201).json(todo);
});

// READ all
app.get("/todos", (req, res) => res.json(todos));

// READ one
app.get("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

// UPDATE
app.put("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  const error = validate(req.body, { partial: true });
  if (error) return res.status(400).json({ error });
  if (req.body.title !== undefined) todo.title = req.body.title.trim();
  if (req.body.completed !== undefined) todo.completed = req.body.completed;
  res.json(todo);
});

// DELETE
app.delete("/todos/:id", (req, res) => {
  const index = todos.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Todo not found" });
  const [removed] = todos.splice(index, 1);
  res.json(removed);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Todo API running on http://localhost:${PORT}`));
