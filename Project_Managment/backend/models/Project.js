const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, required: true, enum: ["Pending", "In Progress", "Completed"] }
});

const Project = mongoose.model("Project", ProjectSchema);

module.exports = Project;
