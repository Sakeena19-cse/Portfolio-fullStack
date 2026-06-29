const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    category: String,
    name: String,
    level: Number
});

module.exports = mongoose.model("Skill", skillSchema);