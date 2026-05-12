const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

/* Schema */

const taskSchema = new mongoose.Schema({
  task: String
});

const Task = mongoose.model("Task", taskSchema);

/* Get Tasks */

app.get("/tasks", async (req, res) => {

  const tasks = await Task.find();

  res.json(tasks);

});

/* Add Task */

app.post("/tasks", async (req, res) => {

  const newTask = new Task({
    task: req.body.task
  });

  await newTask.save();

  res.json(newTask);

});

/* Delete Task */

app.delete("/tasks/:id", async (req, res) => {

  await Task.findByIdAndDelete(req.params.id);

  res.json({
    message: "Task Deleted"
  });

});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});