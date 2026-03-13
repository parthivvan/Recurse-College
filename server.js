require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Define Leaderboard Schema
const leaderboardSchema = new mongoose.Schema({
    name: String,
    score: Number
});

const Leaderboard = mongoose.model("Leaderboard", leaderboardSchema);

// API Routes

// Get Leaderboard (Top 5 Players)
app.get('/leaderboard', async (req, res) => {
    try {
        const topPlayers = await Leaderboard.find().sort({ score: -1 }).limit(5);
        res.json(topPlayers);
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// Add/Update Score
app.post('/leaderboard', async (req, res) => {
    const { name, score } = req.body;
    try {
        let player = await Leaderboard.findOne({ name });
        if (player) {
            // Update score if higher
            if (score > player.score) {
                player.score = score;
                await player.save();
            }
        } else {
            // Add new player
            player = new Leaderboard({ name, score });
            await player.save();
        }
        res.json({ message: "Score Updated!" });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
