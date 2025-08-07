// src/BulkOrderPage.js

import React, { useState } from 'react';
import { db } from './firebaseConfig'; // Import our Firestore database instance
import { collection, addDoc } from 'firebase/firestore'; // Import Firestore functions for adding documents

function BulkOrderPage() {
  // State variables to hold form input values
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phoneNumber: '',
    productInterest: '',
    quantity: '',
    deliveryLocation: '',
    message: '',
  });

  // State variables for message box feedback (success/error)
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState(null); // 'success' or 'error'
  const [isLoading, setIsLoading] = useState(false); // To show loading state

  // Function to handle changes in form input fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Keep existing form data
      [name]: value, // Update the specific field that changed
    });
  };

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission behavior (page reload)
    setIsLoading(true); // Set loading state to true

    // Basic validation (you can add more complex validation here)
    if (!formData.companyName || !formData.contactPerson || !formData.email || !formData.phoneNumber || !formData.productInterest || !formData.quantity) {
      setMessage('Please fill in all required fields.');
      setMessageType('error');
      setIsLoading(false);
      return;
    }

    try {
      // Add a new document to the 'bulkOrders' collection in Firestore
      // The addDoc function automatically generates a unique ID for the document
      await addDoc(collection(db, 'bulkOrders'), {
        ...formData, // Spread all form data into the document
        timestamp: new Date(), // Add a timestamp for when the order was submitted
      });

      // Show success message
      setMessage('Your bulk order inquiry has been submitted successfully! We will contact you soon.');
      setMessageType('success');

      // Clear the form after successful submission
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phoneNumber: '',
        productInterest: '',
        quantity: '',
        deliveryLocation: '',
        message: '',
      });

    } catch (error) {
      // Log the error to the console for debugging
      console.error("Error adding document: ", error);
      // Show error message to the user
      setMessage('There was an error submitting your inquiry. Please try again later.');
      setMessageType('error');
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };

  return (
    <div className="container">
      <h1 className="text-4xl font-bold mb-6 text-center">Bulk Order Inquiry</h1>
      <p className="text-lg text-gray-700 mb-8 text-center">
        Interested in purchasing Eka Energy Water in large quantities for your business or event?
        Please fill out the form below, and our sales team will get in touch with you shortly to discuss your needs and provide a custom quote.
      </p>

      {/* Message box for success or error feedback */}
      {message && (
        <div className={`message-box ${messageType === 'success' ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="form-group">
          <label htmlFor="companyName">Company Name <span className="text-red-500">*</span></label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contactPerson">Contact Person Name <span className="text-red-500">*</span></label>
          <input
            type="text"
            id="contactPerson"
            name="contactPerson"
            value={formData.contactPerson}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address <span className="text-red-500">*</span></label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number <span className="text-red-500">*</span></label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="productInterest">Product(s) of Interest <span className="text-red-500">*</span></label>
          <input
            type="text"
            id="productInterest"
            name="productInterest"
            value={formData.productInterest}
            onChange={handleChange}
            placeholder="e.g., Eka Energy Water Original, Mixed Flavors"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Estimated Quantity (e.g., cases, pallets) <span className="text-red-500">*</span></label>
          <input
            type="text" // Using text to allow for units like "cases" or "pallets"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="e.g., 500 cases, 10 pallets"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="deliveryLocation">Preferred Delivery Location (City, State/Region)</label>
          <input
            type="text"
            id="deliveryLocation"
            name="deliveryLocation"
            value={formData.deliveryLocation}
            onChange={handleChange}
            placeholder="e.g., Mumbai, Maharashtra"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Additional Message / Specific Requirements</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            placeholder="Any specific flavors, delivery timelines, or other details?"
          ></textarea>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={isLoading}>
          {isLoading ? 'Submitting...' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}

export default BulkOrderPage;
