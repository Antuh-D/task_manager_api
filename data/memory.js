// In-memory database
const db = {
    tasks: [],      // array to store tasks
    idCounter: 1,   // counter to generate unique task IDs
};

module.exports = db;
