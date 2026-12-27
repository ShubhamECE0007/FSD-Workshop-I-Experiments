const express = require('express');
const fs = require('fs/promises');
const path = require('path');
const app = express();

const page = (file) => async (req, res) => {
  try {
    const html = await fs.readFile(path.join(__dirname, 'public', file), 'utf8');
    res.type('html').send(html);
  } catch {
    res.status(500).send('Server error');
  }
};

app.get('/', page('index.html'));
app.get('/about', page('about.html'));
app.get('/contact', page('contact.html'));
app.use((req, res) => res.status(404).send('Page not found'));

app.listen(3000, () => console.log('Open http://localhost:3000'));

