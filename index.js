const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory database
const names = [];

/* -------------------- CREATE -------------------- */
// POST /names
app.post("/names", (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            error: "Name is required."
        });
    }

    names.push(name);

    res.status(201).json({
        message: "Name added successfully.",
        data: names
    });
});

/* -------------------- READ ALL -------------------- */
// GET /names
app.get("/names", (req, res) => {
    res.status(200).json({
        message: "Success",
        data: names
    });
});

/* -------------------- READ ONE -------------------- */
// GET /names/0
app.get("/names/:index", (req, res) => {
    const index = Number(req.params.index);

    if (index < 0 || index >= names.length) {
        return res.status(404).json({
            error: "Name not found."
        });
    }

    res.status(200).json({
        name: names[index]
    });
});

/* -------------------- UPDATE -------------------- */
// PUT /names/0
app.put("/names/:index", (req, res) => {
    const index = Number(req.params.index);
    const { name } = req.body;

    if (index < 0 || index >= names.length) {
        return res.status(404).json({
            error: "Name not found."
        });
    }

    if (!name) {
        return res.status(400).json({
            error: "Name is required."
        });
    }

    names[index] = name;

    res.status(200).json({
        message: "Name updated successfully.",
        data: names
    });
});

/* -------------------- DELETE -------------------- */
// DELETE /names/0
app.delete("/names/:index", (req, res) => {
    const index = Number(req.params.index);

    if (index < 0 || index >= names.length) {
        return res.status(404).json({
            error: "Name not found."
        });
    }

    const deletedName = names.splice(index, 1);

    res.status(200).json({
        message: "Name deleted successfully.",
        deleted: deletedName[0],
        data: names
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});