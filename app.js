const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<html><body><h1>App Page</h1><p>Welcome to the basic app page.</p></body></html>');
});

app.get('/hello', (req, res) => {
  res.send('<html><body><h1>Hello Page</h1><p>Welcome to the hello page.</p></body></html>');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});