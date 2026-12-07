const express = require("express");
const cors = require("cors");
const sendContactMessage = require("./sendContactMessage");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.CONTACT_ALLOWED_ORIGIN || "http://localhost:5173",
}));
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Le serveur HOUEDONOU & FILS fonctionne correctement.",
    });
});

app.post("/api/contact", async (req, res) => {
    const result = await sendContactMessage(req.body);
    return res.status(result.status).json(result.body);
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
}

module.exports = app;
