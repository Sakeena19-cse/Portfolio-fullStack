const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    technologies: {
        type: [String],
        required: true
    },
    github: {
        type: String,
        required: true
    },
    liveDemo: {
        type: String,
        default: ""
    },
    image: {
        type: String,
        default:""
    }
});

module.exports = mongoose.model("Project", projectSchema);