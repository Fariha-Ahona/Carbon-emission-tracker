// import './App.css'
// import React from 'react'
// import Home from './Home'

// function App() {
//   return (
//     <div className="w-screen min-h-screen overflow-x-hidden bg-white font-sans">
//       <Home />
//     </div>
//   );
// }


// export default App
// App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Home';
import Calculator from './Calculator'
import ChatBot from "./ChatBot";
import Login from './Login';
import Signup from './Signup';
import EcoProgressTracker from './EcoProgressTracker';
import ContactPage from './ContactPage';
import AboutUs from "./AboutUs";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/chatbot" element={<ChatBot />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/eco-tracker" element={<EcoProgressTracker />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </Router>
  )
}

export default App
