// server.js
const express = require('express');
const React = require('react');
const { renderToString } = require('react-dom/server');
const App = require('../src/App');

const server = express();

server.get('/', (req, res) => {
  // Render the app to HTML
  const appHtml = renderToString(React.createElement(App));

  // Send the HTML to the client
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>My React App</title>
    </head>
    <body>
      <div id="root">${appHtml}</div>
      <script src="/index.js" defer></script>
    </body>
    </html>
  `);
});

server.listen(3001, () => {
  console.log('Server is running on port 3001');
});
