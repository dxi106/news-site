# News App

A responsive news application built with React and Node.js that fetches and displays the latest news articles from various categories and countries.

## Features

- Browse news by category (business, entertainment, general, health, science, sports, technology)
- Filter news by country (US, UK, Canada, Australia, India)
- Responsive design that works on mobile, tablet, and desktop
- Clean and modern UI with Material-UI components
- Real-time news updates

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- NewsAPI key (get one from https://newsapi.org/)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd news-app
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env` file in the `backend` directory if it doesn't exist
   - Add your NewsAPI key:
     ```
     PORT=5000
     NEWS_API_KEY=your_newsapi_key_here
     ```

4. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

## Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   node server.js
   ```
   The backend will start on http://localhost:5000

2. **Start the frontend development server**
   In a new terminal:
   ```bash
   cd frontend
   npm start
   ```
   The frontend will open in your default browser at http://localhost:3000

## Available Scripts

In the project directory, you can run:

### `npm start` (frontend)
Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test` (frontend)
Launches the test runner in interactive watch mode.

### `npm run build` (frontend)
Builds the app for production to the `build` folder.

## API Usage

The application uses the NewsAPI (https://newsapi.org/) to fetch news articles. You'll need to sign up for a free API key and add it to the `.env` file in the backend directory.

## Dependencies

### Backend
- express: Web framework
- cors: Middleware for enabling CORS
- axios: HTTP client for making API requests
- dotenv: Loads environment variables from .env file

### Frontend
- React: JavaScript library for building user interfaces
- @mui/material: React UI component library
- @emotion/react: CSS-in-JS library
- @emotion/styled: Styling for Material-UI
- @mui/icons-material: Material icons
- axios: HTTP client for making API requests

## License

This project is open source and available under the [MIT License](LICENSE).
