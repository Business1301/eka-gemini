// src/HomePage.js

import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function HomePage() {
  return (
    <div className="container">
      {/* Hero Section */}
      <motion.section 
        className="text-center py-16 md:py-24 mb-12"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="glass p-8 rounded-2xl">
          <motion.h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Eka Energy Water</span>
          </motion.h1>
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto"
          >
            Discover a healthier, cleaner way to boost your energy and stay hydrated.
            Designed for the modern lifestyle, providing a refreshing lift without the sugar, calories, or artificial ingredients.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <button className="btn btn-primary text-lg px-8 py-3">
              Explore Our Products
            </button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Grid */}
      <motion.section 
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        {[
          {
            icon: '⚡',
            title: 'Pure Energy',
            description: 'Natural caffeine from green tea provides a smooth, sustained energy boost without the jitters or crash.'
          },
          {
            icon: '💧',
            title: 'Optimal Hydration',
            description: 'Crafted with purified water, it\'s the perfect way to quench your thirst and replenish your body.'
          },
          {
            icon: '🌿',
            title: 'Clean & Healthy',
            description: 'Zero sugar, zero calories, and no artificial flavors or colors. Just pure, refreshing goodness.'
          }
        ].map((feature, index) => (
          <motion.div 
            key={index}
            className="glass p-8 rounded-2xl text-center hover:shadow-lg transition-all duration-300"
            variants={fadeInUp}
            whileHover={{ y: -5 }}
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="glass p-12 rounded-2xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold mb-6">Why Choose Eka Energy Water?</h2>
        <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
          In a world full of sugary drinks and artificial stimulants, Eka Energy Water stands out as a superior choice.
          We combine the essential benefits of hydration with a gentle, effective energy kick, making it ideal for
          workouts, late-night studies, or simply powering through your day.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn btn-primary px-8 py-3">
            Learn More About Us
          </button>
          <button className="btn bg-white text-gray-800 border border-gray-200 hover:bg-gray-50 px-8 py-3">
            Shop Now
          </button>
        </div>
      </motion.section>
    </div>
  );
}

export default HomePage;