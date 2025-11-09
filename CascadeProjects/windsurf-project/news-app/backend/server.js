/**
 * @file Server entrypoint for the News App backend.
 * @description Express server that exposes a single endpoint to fetch top headlines
 * from NewsAPI, applying basic query filters like country and category.
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

/** @const {import('express').Express} app Express application instance. */
const app = express();
/** @const {number|string} PORT Port the server listens on. */
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// News API configuration
/** @const {string} NEWS_API_KEY API key for NewsAPI, loaded from environment variables. */
const NEWS_API_KEY = process.env.NEWS_API_KEY;
/** @const {string} NEWS_API_URL Base URL for fetching top headlines from NewsAPI. */
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

// API endpoint to fetch news
/**
 * GET /api/news
 * Fetches top headlines from NewsAPI.
 *
 * @param {import('express').Request} req Express request object.
 * @param {import('express').Response} res Express response object.
 * @returns {Promise<void>} Sends JSON response with articles or error payload.
 */
app.get('/api/news', async (req, res) => {
  try {
    const { country = 'us', category = 'general', pageSize = 10 } = req.query;
    
    const response = await axios.get(NEWS_API_URL, {
      params: {
        country,
        category,
        pageSize,
        apiKey: NEWS_API_KEY
      }
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// Health check route
app.get('/', (_req, res) => {
  res.send('News API is running');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
