// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client'; // Correct import for React 18+
import './index.css'; // You can keep this if you have specific global styles, otherwise it's fine.
import App from './App'; // Import the main App component

// Get the root HTML element where our React app will be displayed
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component inside the root element
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);