const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let tasks = [];
let nextTaskId = 1;

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.post("/tasks", (req, res) => {
  const body = req.body || {};
  const title = body.title;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "A task title is required." });
  }

  const task = {
    id: nextTaskId,
    title: title.trim(),
    completed: false,
  };

  nextTaskId += 1;
  tasks.push(task);

  return res.status(201).json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  if (!Number.isInteger(taskId) || taskId < 1) {
    return res.status(400).json({ error: "Task ID must be a positive number." });
  }

  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found." });
  }

  tasks.splice(taskIndex, 1);
  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`To-do API is running at http://localhost:${PORT}`);
});
