// src/AboutPage.js

import React from 'react';

function AboutPage() {
  return (
    <div className="container">
      <h1 className="text-4xl font-bold mb-6 text-center">About Eka Energy Water</h1>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
        <p className="text-md text-gray-700 mb-4">
          Eka Energy Water was born from a simple idea: to create a healthier, more effective alternative to traditional energy drinks. We saw a market flooded with sugary, artificially flavored beverages that often led to jitters and crashes. We believed there was a better way to provide sustained energy and focus, rooted in natural ingredients and pure hydration.
        </p>
        <p className="text-md text-gray-700">
          Starting from a dedicated facility with years of experience in water bottling, we embarked on a journey of extensive research and development. Our goal was to craft a sugar-free, zero-calorie, non-carbonated caffeinated water that not only tastes great but genuinely supports a healthier, more active lifestyle. Eka Energy Water is the culmination of that vision.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="text-md text-gray-700">
          Our mission is to empower individuals to live their best lives by providing innovative, clean, and refreshing hydration solutions. We are committed to using high-quality, natural ingredients to deliver products that enhance well-being without compromise.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Our Values</h2>
        <ul className="list-disc list-inside text-md text-gray-700 space-y-2">
          <li>**Health & Wellness:** Prioritizing the well-being of our consumers with every product.</li>
          <li>**Innovation:** Continuously exploring new and better ways to hydrate and energize.</li>
          <li>**Transparency:** Being open and honest about our ingredients and processes.</li>
          <li>**Sustainability:** Committing to environmentally responsible manufacturing practices.</li>
          <li>**Quality:** Ensuring every bottle meets the highest standards of purity and taste.</li>
        </ul>
      </section>

      <section className="text-center mt-8">
        <h2 className="text-3xl font-semibold mb-4">Meet the Team</h2>
        <p className="text-md text-gray-700">
          Behind Eka Energy Water is a passionate team of industry experts, innovators, and health enthusiasts dedicated to bringing you the best. We combine decades of experience in beverage manufacturing, market research, and product development to ensure Eka Energy Water is a product you can trust and enjoy.
        </p>
        {/* You could add team member photos and short bios here later if you wish! */}
      </section>
    </div>
  );
}

export default AboutPage;