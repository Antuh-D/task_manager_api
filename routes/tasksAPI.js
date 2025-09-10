const express = require("express");
const router = express.Router();
const Task = require("../models/task");
const db = require("../data/memory");

const validStatuses = ["To Do", "In Progress", "Completed"];

// -------------------- CREATE TASK --------------------
router.post("/", (req, res) => {
    try {
        const { title, description, status } = req.body;

        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({ error: "Invalid status value" });
        }

        const newTask = new Task(db.idCounter++, title, description, status);
        db.tasks.push(newTask);

        res.status(201).json(newTask);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// -------------------- GET ALL TASKS --------------------
router.get("/", (req, res) => {
    try {
        const { status } = req.query;

        if (status) {
            if (!validStatuses.includes(status)) {
                return res.status(400).json({ error: "Invalid status filter" });
            }
            const filtered = db.tasks.filter((t) => t.status === status);
            return res.json(filtered);
        }

        res.json(db.tasks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// -------------------- GET SINGLE TASK --------------------
router.get("/:id", (req, res) => {
    try {
        const task = db.tasks.find((t) => t.id === parseInt(req.params.id));
        if (!task) return res.status(404).json({ error: "Task not found" });

        res.json(task);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// -------------------- UPDATE TASK --------------------
router.put("/:id", (req, res) => {
    try {
        const task = db.tasks.find((t) => t.id === parseInt(req.params.id));
        if (!task) return res.status(404).json({ error: "Task not found" });

        const { title, description, status } = req.body;
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({ error: "Invalid status value" });
        }

        if (title) task.title = title;
        if (description) task.description = description;
        if (status) task.status = status;

        res.json(task);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// -------------------- DELETE TASK --------------------
router.delete("/:id", (req, res) => {
    try {
        const index = db.tasks.findIndex((t) => t.id === parseInt(req.params.id));
        if (index === -1) return res.status(404).json({ error: "Task not found" });

        const deletedTask = db.tasks.splice(index, 1);
        res.json(deletedTask[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
