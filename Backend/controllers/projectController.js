const Project = require("../models/project");
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const addProject = async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();

        res.status(201).json({
            success: true,
            message: "Project Added Successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteProject = async (req, res) => {
    try {

        console.log("Deleting ID:", req.params.id);

        const deletedProject = await Project.findByIdAndDelete(req.params.id);

        console.log("Deleted Project:", deletedProject);

        if (!deletedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.json({
            success: true,
            message: "Project Deleted Successfully!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateProject = async (req, res) => {
    try {
        console.log(req.params.id);
        console.log(req.body);

        await Project.findByIdAndUpdate(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Project Updated Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = {
    getProjects,
    addProject,
    deleteProject,
    updateProject
};

