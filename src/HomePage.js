// src/HomePage.js

import React from 'react';

function HomePage() {
  return (
    <div className="container">
      <section className="text-center py-8">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to Eka Energy Water: The Future of Hydration
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Discover a healthier, cleaner way to boost your energy and stay hydrated.
          Eka Energy Water is designed for the modern lifestyle, providing a refreshing lift without the sugar, calories, or artificial ingredients.
        </p>
        <button className="btn-primary">Explore Our Products</button>
      </section>

      <section className="product-showcase">
        <div className="product-card">
          <div className="product-icon">⚡</div> {/* Lightning bolt emoji for energy */}
          <h3>Pure Energy</h3>
          <p>Natural caffeine from green tea provides a smooth, sustained energy boost without the jitters or crash.</p>
        </div>
        <div className="product-card">
          <div className="product-icon">💧</div> {/* Droplet emoji for hydration */}
          <h3>Optimal Hydration</h3>
          <p>Crafted with purified water, it's the perfect way to quench your thirst and replenish your body.</p>
        </div>
        <div className="product-card">
          <div className="product-icon">🌿</div> {/* Leaf emoji for natural */}
          <h3>Clean & Healthy</h3>
          <p>Zero sugar, zero calories, and no artificial flavors or colors. Just pure, refreshing goodness.</p>
        </div>
      </section>

      <section className="text-center py-8 mt-8">
        <h2 className="text-3xl font-semibold mb-4">Why Choose Eka Energy Water?</h2>
        <p className="text-md text-gray-600 mb-6">
          In a world full of sugary drinks and artificial stimulants, Eka Energy Water stands out as a superior choice.
          We combine the essential benefits of hydration with a gentle, effective energy kick, making it ideal for
          workouts, late-night studies, or simply powering through your day.
        </p>
        <button className="btn-primary">Learn More About Us</button>
      </section>
    </div>
  );
}

export default HomePage;