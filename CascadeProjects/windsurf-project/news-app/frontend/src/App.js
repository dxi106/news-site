/**
 * @file React frontend for the News App.
 * @description Displays top headlines with filters for country and category.
 */
import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  CircularProgress,
  AppBar,
  Toolbar,
  TextField,
  MenuItem,
  Box,
  Link
} from '@mui/material';
import axios from 'axios';
import './App.css';

/**
 * Available news categories.
 * @type {Array<string>}
 */
const categories = [
  'business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'
];

/**
 * Available country filters.
 * @type {Array<{code: string, name: string}>}
 */
const countries = [
  { code: 'us', name: 'United States' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'ca', name: 'Canada' },
  { code: 'au', name: 'Australia' },
  { code: 'in', name: 'India' }
];

/**
 * Root application component.
 * Manages selected country and category, fetches articles, and renders the grid.
 * @returns {JSX.Element} The rendered application.
 */
function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [country, setCountry] = useState('us');
  const [category, setCategory] = useState('general');

  // Fetch articles whenever filters change.
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/news?country=${country}&category=${category}`);
        setArticles(response.data.articles);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [country, category]);

  /**
   * Handle country select change.
   * @param {import('react').ChangeEvent<HTMLInputElement>} event Change event.
   * @returns {void}
   */
  const handleCountryChange = (event) => {
    setCountry(event.target.value);
  };

  /**
   * Handle category select change.
   * @param {import('react').ChangeEvent<HTMLInputElement>} event Change event.
   * @returns {void}
   */
  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
  };

  return (
    <div className="App">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            News App
          </Typography>
          <TextField
            select
            label="Country"
            value={country}
            onChange={handleCountryChange}
            variant="outlined"
            size="small"
            sx={{ minWidth: 150, mr: 2, backgroundColor: 'white' }}
          >
            {countries.map((option) => (
              <MenuItem key={option.code} value={option.code}>
                {option.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Category"
            value={category}
            onChange={handleCategoryChange}
            variant="outlined"
            size="small"
            sx={{ minWidth: 150, backgroundColor: 'white' }}
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </MenuItem>
            ))}
          </TextField>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4}>
            {articles.map((article, index) => (
              <Grid item key={index} xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  {article.urlToImage && (
                    <CardMedia
                      component="img"
                      height="200"
                      image={article.urlToImage}
                      alt={article.title}
                    />
                  )}
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h2">
                      {article.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {article.description}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(article.publishedAt).toLocaleDateString()} • {article.source?.name}
                    </Typography>
                    <Box mt={1}>
                      <Link href={article.url} target="_blank" rel="noopener noreferrer">
                        Read more
                      </Link>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </div>
  );
}

export default App;
