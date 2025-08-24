const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, enum: ["To Do", "In Progress", "Completed"], default: "To Do" },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" }, // Link task to a project
});

module.exports = mongoose.model("Task", TaskSchema);
