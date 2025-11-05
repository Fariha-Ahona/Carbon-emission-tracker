import React, { useState } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar'; // <-- STEP 1: Import the Navbar component

// It's good practice to use a consistent API client, even for public endpoints.
const apiClient = axios.create({
  baseURL: "http://localhost:8000/api",
});

function ContactPage() {
  // State to hold the form data
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    subject: '',
    message: '',
  });

  // State to manage submission status (loading, error, success)
  const [status, setStatus] = useState({
    loading: false,
    error: null,
    success: null,
  });

  // A single handler to update the form data state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handler for form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: null });

    try {
      // Send the form data to our new backend endpoint
      await apiClient.post('/contact/', formData);
      
      // On success: show a success message and clear the form
      setStatus({ loading: false, error: null, success: 'Message sent successfully! We will get back to you soon.' });
      setFormData({ first_name: '', last_name: '', email: '', subject: '', message: '' });

    } catch (err) {
      // On failure: show an error message
      setStatus({ loading: false, success: null, error: 'Something went wrong. Please try again.' });
      console.error("Contact form submission error:", err);
    }
  };

  return (
    // Use a main div or a React Fragment <> to wrap both components
    <div className="bg-white">
      {/* STEP 2: Add the Navbar component right at the top */}
      <Navbar />

      {/* The rest of your contact page content remains exactly the same */}
      <section
        id="contact"
        className="w-full px-6 md:px-20 py-16 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row gap-8 items-stretch max-w-7xl mx-auto">
          <div className="relative rounded-lg overflow-hidden md:w-1/3 w-full min-h-[400px] flex items-center justify-center">
            <div
              className="absolute inset-0 bg-cover bg-center brightness-70 opacity-90"
              style={{ backgroundImage: "url('images/contact.png')" }}
            ></div>
            <div className="relative z-10 text-white p-10 space-y-6">
              <h2 className="text-3xl font-bold">Contact Us</h2>
              <div className="space-y-4 text-sm/7">
                <div className="flex items-start space-x-3"><span>📍</span><p>4871 Renwick, Holtsville, New York</p></div>
                <div className="flex items-start space-x-3"><span>✉</span><p>anymail@mail.com</p></div>
                <div className="flex items-start space-x-3"><span>📞</span><p>+1 234 567 890</p></div>
                <div className="flex items-start space-x-3"><span>🗓</span><p>Mon - Fri: 9 AM - 6 PM</p></div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 flex-1 flex flex-col justify-between rounded-lg border border-gray-100 shadow text-black">
            <div>
              <h2 className="text-2xl font-bold mb-2">Get In Touch With Us</h2>
              <p className="font-semibold mb-2">AND WE WILL GET BACK TO YOU.</p>
              <div className="border-b-2 border-green-400 w-16 mb-6"></div>
            </div>
            
            {/* The form is now connected to state and handlers */}
            <form onSubmit={handleSubmit} className="space-y-4 flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="first_name"
                  placeholder="First Name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className="p-3 bg-gray-100 w-full rounded outline-none"
                  required
                />
                <input
                  type="text"
                  name="last_name"
                  placeholder="Last Name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className="p-3 bg-gray-100 w-full rounded outline-none"
                  required
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="p-3 bg-gray-100 w-full rounded outline-none"
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="p-3 bg-gray-100 w-full rounded outline-none"
                required
              />
              <textarea
                name="message"
                placeholder="Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="p-3 bg-gray-100 w-full rounded outline-none resize-none"
                required
              ></textarea>
              
              {/* Display success or error messages */}
              {status.success && <p className="text-green-600">{status.success}</p>}
              {status.error && <p className="text-red-600">{status.error}</p>}

              <button
                type="submit"
                disabled={status.loading}
                className="bg-green-700 text-white px-6 py-2 rounded font-semibold hover:bg-green-600 disabled:bg-gray-400"
              >
                {status.loading ? 'SUBMITTING...' : 'SUBMIT'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;