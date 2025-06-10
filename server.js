require('ignore-styles');
require('@babel/register')({
  presets: ['@babel/preset-env', '@babel/preset-react'],
  plugins: ['@babel/plugin-transform-runtime']
});

const fs = require('fs');
const express = require('express');
const path = require('path');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const { StaticRouter } = require('react-router-dom/server');
const App = require('./src/App').default;
const { Helmet } = require('react-helmet');

const app = express();

// Serve static files from the build directory
app.use(express.static(path.join(__dirname, './build')));

// Middleware to log all incoming requests
app.use((req, res, next) => {
  console.log(`Request received: ${req.method} ${req.url}`);
  next();
});

// Handle all routes
app.get('*', (req, res) => {
  console.log('Handling request for:', req.url); // Debug log for request URL

  const context = {};

  // Render React app to HTML string
  const appHtml = ReactDOMServer.renderToString(
    <StaticRouter location={req.url} context={context}>
      <App />
    </StaticRouter>
  );

  // Get Helmet data for setting HTML head tags
  const helmet = Helmet.renderStatic();

  // Redirect if needed
  if (context.url) {
    console.log('Redirecting to:', context.url); // Debug log for redirects
    return res.redirect(301, context.url);
  }

  // Read the index.html file and inject the rendered HTML
  fs.readFile(path.join(__dirname, './build/index.html'), 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading index.html:', err);
      return res.status(500).send('An error occurred');
    }

    // Conditional rendering for client-side injection
    const html = data.replace('<div id="root"></div>', typeof window !== 'undefined' && typeof document !== 'undefined'  ? `<div id="root">${appHtml}</div>` : appHtml)
      .replace('</head>', `${helmet.title.toString()}
        ${helmet.meta.toString()}
        ${helmet.link.toString()}
      </head>`);
    console.log('Sending HTML response'); // Debug log for HTML response
    res.send(html);
  });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});