import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();
  // Add state to hold form data and errors
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      // POST to the new backend endpoint
      await axios.post("http://127.0.0.1:8000/api/users/register/", {
        username: form.username,
        email: form.email,
        password: form.password,
      });
      alert("Signup successful! Please log in.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-100 p-4">
      <div className="flex w-full max-w-4xl bg-white border-4 border-gray-300 rounded-xl shadow-lg overflow-hidden min-h-[600px]">
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <div className="flex flex-col items-center">
            <img src="images/evolution.png" alt="logo" className="w-20 mb-4" />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Create your GreenTrack Account</h2>
            <p className="mb-6 text-gray-800">Sign up to start your journey</p>

            {/* Add the form tag and submission handler */}
            <form onSubmit={handleSubmit} className="w-full">
              <input
                type="text"
                name="username" // Add name attribute
                value={form.username} // Control the component with state
                onChange={handleChange} // Add change handler
                placeholder="Username (for login)"
                className="mb-4 w-full px-4 py-2 border border-gray-300 rounded placeholder-green-500"
                required
              />
              <input
                type="email"
                name="email" // Add name attribute
                value={form.email} // Control the component with state
                onChange={handleChange} // Add change handler
                placeholder="Email address"
                className="mb-4 w-full px-4 py-2 border border-gray-300 rounded placeholder-green-500"
                required
              />
              <input
                type="password"
                name="password" // Add name attribute
                value={form.password} // Control the component with state
                onChange={handleChange} // Add change handler
                placeholder="Password"
                className="mb-4 w-full px-4 py-2 border border-gray-300 rounded placeholder-green-500"
                required
              />

              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

              <button type="submit" className="w-full py-2 bg-green-800 hover:bg-green-600 text-white font-semibold rounded shadow">
                SIGN UP
              </button>
            </form>

            <div className="mt-6">
              <p className="text-sm text-gray-700">
                Already have an account?{" "}
                <Link to="/login" className="ml-2 px-3 py-1 border border-green-800 text-green-600 rounded hover:bg-green-800 hover:text-white transition-all">
                  LOG IN
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-green-800 to-green-900 items-center justify-center text-white p-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">One step closer to sustainability</h2>
            <p className="text-sm">By signing up with GreenTrack, you’re contributing to a greener, more conscious future. Let’s reduce carbon together.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;