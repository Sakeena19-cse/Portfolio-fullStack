const mongoose = require("mongoose");
require("dotenv").config();

const Skill = require("./models/Skill");

mongoose.connect(process.env.MONGO_URI, {
    dbName: "portfolioDB",
    serverSelectionTimeoutMS: 10000
})
.then(async () => {

    console.log("MongoDB Connected");

    await Skill.deleteMany({});

    await Skill.insertMany([
    { category: "Frontend", name: "HTML5", level: 95 },
    { category: "Frontend", name: "CSS3", level: 90 },
    { category: "Frontend", name: "JavaScript", level: 85 },
    { category: "Frontend", name: "ReactJS", level: 75 },

    { category: "Programming", name: "Java", level: 75 },
    { category: "Programming", name: "Python", level: 80 },
    { category: "Programming", name: "C", level: 80 },

    { category: "Backend", name: "Node.js", level: 75 },
    { category: "Backend", name: "Express.js", level: 70 },

    { category: "Database", name: "MongoDB", level: 80 },
    { category: "Database", name: "SQL", level: 65 },

    { category: "Data Analytics", name: "Power BI", level: 85 }
]);
console.log("Skills Added Successfully");

    mongoose.connection.close();

})
.catch(err => console.log(err));
