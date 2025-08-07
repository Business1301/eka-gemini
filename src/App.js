// src/App.js

import React, { useState } from 'react';
import './App.css'; // Import the main styling file

// Import all your page components
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import BenefitsPage from './BenefitsPage';
import BulkOrderPage from './BulkOrderPage';

function App() {
  // State to manage which page is currently active
  // 'home' will be the default page when the app starts
  const [currentPage, setCurrentPage] = useState('home');

  // Function to render the correct page component based on currentPage state
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'benefits':
        return <BenefitsPage />;
      case 'bulk-order':
        return <BulkOrderPage />;
      default:
        return <HomePage />; // Fallback to home page
    }
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav>
        <a href="#home" className="logo" onClick={() => setCurrentPage('home')}>
          Eka Energy Water
        </a>
        <div className="nav-links">
          <a href="#home" onClick={() => setCurrentPage('home')}>Home</a>
          <a href="#about" onClick={() => setCurrentPage('about')}>About Us</a>
          <a href="#benefits" onClick={() => setCurrentPage('benefits')}>Benefits</a>
          <a href="#bulk-order" onClick={() => setCurrentPage('bulk-order')}>Bulk Order</a>
        </div>
      </nav>

      {/* Main Content Area - Renders the selected page */}
      <main>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer>
        <p>&copy; {new Date().getFullYear()} Eka Energy Water. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;