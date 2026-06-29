const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Contact = require("./models/contact");
require("dotenv").config();
const contactRoutes = require("./routes/contactRoutes");
const projectRoutes = require("./routes/projectRoutes");
const skillRoutes = require("./routes/skillRoutes");
const app = express();
const authRoutes = require("./routes/authRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/contact",contactRoutes);
app.use("/api/projects",projectRoutes);
app.use("/api/skills", skillRoutes);
console.log("MONGO_URI:",process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI, {
  dbName: "portfolioDB",
  serverSelectionTimeoutMS: 10000
})
.then(() => console.log(" MongoDB Connected"))
.catch((err) => console.log(" MongoDB Connection Error:", err));

app.get("/", (req, res) => {
    res.send("Portfolio Backend is running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
const Project = require("./models/project");

app.get("/add-project", async (req, res) => {
    try {
        const project = new Project({
            title: "Portfolio Website",
            description: "A full-stack portfolio website built using HTML, CSS, JavaScript, Node.js, Express, and MongoDB.",
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "Node.js",
                "Express",
                "MongoDB"
            ],
            github: "https://github.com/your-github",
            liveDemo: ""
        });

        await project.save();

        res.send("Project Added Successfully!");
    } catch (err) {
        console.error(err);
        res.send("Error adding project");
    }
});
