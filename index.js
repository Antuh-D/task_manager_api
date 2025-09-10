// index.js
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Import routes
const taskRoutes = require("./routes/tasksAPI");
app.use("/tasks", taskRoutes);

// Start server
app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
});
