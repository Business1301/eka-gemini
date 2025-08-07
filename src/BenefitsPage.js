// src/BenefitsPage.js

import React from 'react';

function BenefitsPage() {
  return (
    <div className="container">
      <h1 className="text-4xl font-bold mb-6 text-center">Why Eka Energy Water is Your Best Choice</h1>

      <p className="text-lg text-gray-700 mb-8 text-center">
        Tired of sugary crashes and artificial ingredients? Eka Energy Water offers a revolutionary approach to energy and hydration,
        designed to fuel your body and mind naturally.
      </p>

      <div className="benefits-grid">
        <div className="benefit-item">
          <div className="icon">🚫🍬</div> {/* No sugar icon */}
          <h3>Zero Sugar, Zero Calories</h3>
          <p>Unlike most energy drinks packed with unhealthy sugars and empty calories, Eka Energy Water offers a clean boost without compromising your diet or health goals.</p>
        </div>

        <div className="benefit-item">
          <div className="icon">🌱</div> {/* Plant icon for natural */}
          <h3>Natural Caffeine Source</h3>
          <p>We use natural caffeine derived from green tea, providing a smoother, sustained energy release without the jitters or sudden crash often associated with synthetic caffeine.</p>
        </div>

        <div className="benefit-item">
          <div className="icon">💧</div> {/* Water droplet icon */}
          <h3>Superior Hydration</h3>
          <p>As pure water, Eka Energy Water effectively hydrates your body, an essential benefit often overlooked by sugary, dehydrating traditional energy drinks.</p>
        </div>

        <div className="benefit-item">
          <div className="icon">🧘‍♀️</div> {/* Yoga/calm icon */}
          <h3>Non-Carbonated & Gentle</h3>
          <p>Enjoy a smooth, non-carbonated experience that's gentle on your stomach, making it ideal for any time of day, including before or during workouts.</p>
        </div>

        <div className="benefit-item">
          <div className="icon">🧠</div> {/* Brain icon for focus */}
          <h3>Enhanced Focus & Alertness</h3>
          <p>The balanced caffeine content helps improve mental clarity, reaction time, and concentration, supporting your cognitive performance naturally.</p>
        </div>

        <div className="benefit-item">
          <div className="icon">✨</div> {/* Sparkle/clean icon */}
          <h3>No Artificial Additives</h3>
          <p>Free from artificial flavors, colors, and preservatives, Eka Energy Water is a truly clean label product you can feel good about consuming.</p>
        </div>
      </div>

      <section className="text-center mt-8 py-8 bg-gray-50 rounded-lg">
        <h2 className="text-3xl font-semibold mb-4 text-004d40">Make the Healthier Switch Today!</h2>
        <p className="text-md text-gray-700 mb-6">
          Eka Energy Water isn't just a drink; it's a lifestyle choice for those who demand more from their beverages.
          Experience the difference of clean energy and optimal hydration.
        </p>
        <button className="btn-primary">Order Now</button>
      </section>
    </div>
  );
}

export default BenefitsPage;