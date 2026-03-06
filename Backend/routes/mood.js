const express = require("express");
const axios = require("axios");
require("dotenv").config();

const Sentiment = require("sentiment");
const sentiment = new Sentiment();

const router = express.Router();

// Detect mood from text
function detectMood(text) {
    const score = sentiment.analyze(text).score;

    if (score > 2) {
        return "happy";
    }
    if (score < -2) {
        return "sad";
    }
    return "relaxed";
}

// Route
router.post("/", async (req, res) => {
    try {

        const mood = detectMood(req.body.text);
        const YOUTUBE_API = process.env.API_KEY;

        const query = {
            happy: "Lungi dance song",
            sad: "Arijit Singh sad songs",
            relaxed: "Galipata songs"
        };

        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query[mood]}&key=${YOUTUBE_API}&type=video&maxResults=5`;

        const response = await axios.get(url);

        res.json(response.data.items);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching videos" });
    }
});

module.exports = router;