const express = require("express");
const router = express.Router();
const Contact = require("../models/contact");

// GET all contacts
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Error fetching contacts"
        });
    }
});
router.post("/", async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();

        console.log("Contact Saved");

        res.json({
            success: true,
            message: "Message Received Successfully!"
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Error saving contact"
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});
router.delete("/:id", async (req, res) => {
    try {

        await Contact.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Message Deleted Successfully!"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
});

module.exports = router;