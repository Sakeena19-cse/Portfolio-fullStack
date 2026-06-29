const Skill = require("../models/Skill");

const getSkills = async (req, res) => {
    try {
        const skills = await Skill.find();
        res.json(skills);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const addSkill = async (req, res) => {
    try {
        const skill = new Skill(req.body);
        await skill.save();

        res.status(201).json({
            success: true,
            message: "Skill Added Successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateSkill = async (req, res) => {
    try {

        await Skill.findByIdAndUpdate(req.params.id, req.body);

        res.json({
            success: true,
            message: "Skill Updated Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteSkill = async (req, res) => {
    try {

        await Skill.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Skill Deleted Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getSkills,
    addSkill,
    updateSkill,
    deleteSkill
};