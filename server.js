const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/timeline', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'timeline.html'));
});

app.get('/eras', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'eras.html'));
});

app.get('/civilizations', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'civilizations.html'));
});

app.get('/resources', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'resources.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Galactic Chronicles server running on http://localhost:${PORT}`);
});