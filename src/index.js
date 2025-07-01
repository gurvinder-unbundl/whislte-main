import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from './components/ConfigContext.js';
import './index.css';
import App from './App.js';
import reportWebVitals from './reportWebVitals.js';

const root = ReactDOM.createRoot(document.getElementById('root'));

function sendToAnalytics({ id, name, value }) {
  if (window.gtag) {
    window.gtag('event', name, {
      event_category: 'Web Vitals',
      value: Math.round(name === 'CLS' ? value * 1000 : value), // CLS is unitless, others in ms
      event_label: id, // id unique to current page load
      non_interaction: true, // Ensure it doesn't affect bounce rate
    });
  } else {
    // Fallback or log if gtag not available (useful during development if gtag hasn't loaded)
    console.log('Web Vitals Report:', { id, name, value });
  }
}

root.render(
  <React.StrictMode>
     <ConfigProvider>
      <App />
    </ConfigProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals(sendToAnalytics);
