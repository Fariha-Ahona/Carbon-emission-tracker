// import React from "react";
// import { useEffect } from "react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import Swiper from "swiper";
// import "./responsive.css";
// import FlipCard from "./flip";
// import { Link } from "react-router-dom";
// function Home() {
//   useEffect(() => {
//     const swiper = new Swiper(".mySwiper", {
//       slidesPerView: 3,
//       spaceBetween: 30,
//       loop: true,
//       autoplay: {
//         delay: 4000,
//         disableOnInteraction: false,
//       },
//       pagination: {
//         el: ".swiper-pagination",
//       },
//       breakpoints: {
//         640: { slidesPerView: 1 },
//         768: { slidesPerView: 2 },
//         1024: { slidesPerView: 3 },
//       },
//     });

//     const menuToggle = document.getElementById("menu-toggle");
//     const mobileMenu = document.getElementById("mobile-menu");

//     menuToggle?.addEventListener("click", () => {
//       mobileMenu?.classList.toggle("hidden");
//     });
//   }, []);

//   return (
//     <div className="w-screen min-h-screen overflow-x-hidden bg-white font-sans">
//       {/* Navbar */}
//       <header className="navbar flex justify-between items-center p-4 bg-green-50 shadow-md">
//         <div className="flex items-center space-x-2">
//           {/* Logo Icon */}
//           <img
//             src="https://img.icons8.com/ios-filled/24/000000/forest.png"
//             alt="logo"
//           />
//           {/* Logo Text */}
//           <div className="text-2xl font-bold text-green-700">GreenTrack</div>
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center space-x-6">
//           <a href="#home" className="text-gray-800 hover:text-green-600">
//             Home
//           </a>
//           <Link to="/about" className="text-gray-800 hover:text-green-600">
//             About
//           </Link>
//           <a href="#features" className="text-gray-800 hover:text-green-600">
//             Features
//           </a>
//           <Link to="/contact" className="text-gray-800 hover:text-green-600">
//             Contact
//           </Link>
//           <Link to="/signup">
//             <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition duration-300 ease-in-out">
//               Get Started
//             </button>
//           </Link>
//         </nav>

//         {/* Hamburger Icon (Mobile) */}
//         <button id="menu-toggle" className="md:hidden focus:outline-none">
//           <svg
//             className="w-6 h-6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 6h16M4 12h16M4 18h16"
//             />
//           </svg>
//         </button>
//       </header>

//       <div
//         id="mobile-menu"
//         className="hidden flex-col bg-white text-center px-4 py-2 shadow-md md:hidden"
//       >
//         <a href="#home" className="py-2 hover:text-green-600">
//           Home
//         </a>
//         <Link to="/about" className="py-2 hover:text-green-600">
//           About
//         </Link>
//         <a href="#features" className="py-2 hover:text-green-600">
//           Features
//         </a>
//         <a href="#contact" className="py-2 hover:text-green-600">
//           Contact
//         </a>
//         <a href="/signup" className="py-2 hover:text-green-600">
//           Get Started
//         </a>
//       </div>

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="bg-green-50 text-gray-800 flex flex-col-reverse md:flex-row items-center px-8 md:px-16 py-12 md:py-24"
//       >
//         <div className="md:w-1/2">
//           <h1 className="text-3xl md:text-4xl font-extrabold text-black leading-tight mb-4">
//             TRACK YOUR CARBON FOOTPRINT & SWITCH TO RENEWABLE ENERGY
//           </h1>
//           <p className="text-gray-600 mb-2">
//             Welcome to GreenTrack, your comprehensive platform for monitoring
//             and reducing your carbon footprint
//           </p>
//           <p className="text-gray-600 mb-6">
//             With GreenTrack, you can easily track your energy consumption,
//             transportation habits, and other carbon-generating activities
//           </p>
//           <div className="flex items-center space-x-4">
//             <a
//               href="/calculator"
//               className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800"
//             >
//               Calculate My Footprint
//             </a>
//             <Link
//               to="/login"
//               className="text-gray-700 font-medium hover:text-white hover:bg-green-800 px-4 py-2 rounded"
//             >
//               {" "}
//               Start Now{" "}
//             </Link>
//           </div>
//         </div>
//         <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
//           <img
//             src="/images/Globe.png"
//             alt="Earth"
//             className="max-w-xs md:max-w-md"
//           />
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section
//         id="about"
//         className="bg-[#FEFEFF] text-gray-800 max-w-6xl mx-auto px-6 py-12"
//       >
//         <div className="flex flex-col md:flex-row items-center justify-evenly md:gap-x-12">
//           <div className="md:w-2/3 text-left">
//             <h2 className="text-3xl font-bold mb-6 pb-20">Why Choose Us</h2>

//             <p className="text-lg leading-relaxed">
//               At <strong>Greentrack</strong>, we make sustainability simple and
//               impactful. Our platform empowers individuals and businesses to
//               track their carbon footprint, gain AI-driven insights, and make
//               climate-conscious decisions effortlessly. Whether you're looking
//               to reduce emissions, make smarter environmental choices, or join a
//               like-minded community, Greentrack helps you drive meaningful
//               change—one step at a time. 🌍🌱
//             </p>
//           </div>
//           <div className="md:w-1/3 flex justify-center mt-6 md:mt-0 brightness-50 opacity-90">
//             <img src="images/us.jpg" alt="Why Choose Us" />
//           </div>
//         </div>
//       </section>

//       <section id="features" className="bg-white py-12">
//         <h2 className="text-center text-3xl font-bold text-gray-900 mb-12">
//           ABOUT GREENTRACK
//         </h2>
//         <div className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto text-green-800">
//           {/* Group 1 */}
//           <div className="flex flex-col gap-6">
//             {/* Link to Carbon Calculator */}
//             <Link to="/calculator">
//               <FlipCard
//                 imgSrc="images/carbon-footprint.png"
//                 title="Carbon Calculator"
//                 backText="Calculates your CO₂ impact based on lifestyle and activities."
//                 bgColor="bg-emerald-500"
//               />
//             </Link>

//             {/* Link to Smart Emission Insight */}
//             <Link to="/chatbot">
//               <FlipCard
//                 imgSrc="images/smaremission.png"
//                 title="Smart Emission Insight"
//                 backText="Get AI-powered analytics on your carbon emissions."
//                 bgColor="bg-[#5D9772]"
//               />
//             </Link>
//           </div>

//           {/* Group 2 */}
//           <div className="my-11">
//             <FlipCard
//               imgSrc="images/oil-and-gas.png"
//               title="Energy Explore"
//               backText="Discover where your energy comes from and its impact."
//               bgColor="bg-white"
//               className="w-52 h-36"
//             />
//           </div>

//           {/* Group 3 */}
//           <div className="flex flex-col gap-6">
//             <Link to="/eco-tracker">
//               <FlipCard
//                 imgSrc="images/evolution.png"
//                 title="Eco Progress Tracker"
//                 backText="Track your sustainability journey and goals."
//                 bgColor="bg-emerald-600"
//               />
//             </Link>

//             <FlipCard
//               imgSrc="images/award.png"
//               title="Eco Achievements"
//               backText="Earn badges for your eco-friendly actions."
//               bgColor="bg-white"
//             />
//           </div>
//         </div>

//         {/* Join Movement */}
//         <div className="bg-green-700 text-white p-6 shadow-lg rounded-lg mt-16 flex flex-col items-center max-w-md mx-auto transition duration-300 hover:bg-green-900 cursor-pointer">
//           <h3 className="text-lg font-semibold">Join the Green Movement</h3>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section
//         id="contact"
//         className="bg-white w-full px-6 md:px-20 py-16 max-w-7xl mx-auto"
//       >
//         <div className="flex flex-col md:flex-row gap-8 items-stretch max-w-7xl mx-auto">
//           <div className="relative rounded-lg overflow-hidden md:w-1/3 w-full min-h-[400px] flex items-center justify-center">
//             <div
//               className="absolute inset-0 bg-cover bg-center brightness-70 opacity-90"
//               style={{ backgroundImage: "url('images/contact.png')" }}
//             ></div>
//             <div className="relative z-10 text-white p-10 space-y-6">
//               <h2 className="text-3xl font-bold">Contact Us</h2>
//               <div className="space-y-4 text-sm/7">
//                 <div className="flex items-start space-x-3">
//                   <span>📍</span>
//                   <p>4871 Renwick, Holtsville, New York</p>
//                 </div>
//                 <div className="flex items-start space-x-3">
//                   <span>✉</span>
//                   <p>anymail@mail.com</p>
//                 </div>
//                 <div className="flex items-start space-x-3">
//                   <span>📞</span>
//                   <p>+1 234 567 890</p>
//                 </div>
//                 <div className="flex items-start space-x-3">
//                   <span>🗓</span>
//                   <p>Mon - Fri: 9 AM - 6 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* <div className="bg-white p-10 flex-1 flex flex-col justify-between rounded-lg border border-gray-100 shadow">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 Get In Touch With Us
//               </h2>
//               <p className="text-green-600 font-semibold mb-2">
//                 AND WE WILL GET BACK TO YOU.
//               </p>
//               <div className="border-b-2 border-green-400 w-16 mb-6"></div>
//             </div>
//             <form className="space-y-4 flex-grow">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                   className="p-3 bg-gray-100 b-full rounded outline-none"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                   className="p-3 bg-gray-100 w-full rounded outline-none"
//                 />
//               </div>
//               <input
//                 type="email"
//                 placeholder="Email"
//                 className="p-3 bg-gray-100 w-full rounded outline-none"
//               />
//               <input
//                 type="text"
//                 placeholder="Subject"
//                 className="p-3 bg-gray-100 w-full rounded outline-none"
//               />
//               <textarea
//                 placeholder="Message"
//                 rows="4"
//                 className="p-3 bg-gray-100 w-full rounded outline-none resize-none"
//               ></textarea>
//               <button
//                 type="submit"
//                 className="bg-green-700 text-white px-6 py-2 rounded font-semibold hover:bg-green-600"
//               >
//                 SUBMIT
//               </button>
//             </form>
//           </div> */}
//           <div className="bg-white p-10 flex-1 flex flex-col justify-between rounded-lg border border-gray-100 shadow text-black">
//             <div>
//               <h2 className="text-2xl font-bold mb-2">Get In Touch With Us</h2>
//               <p className="font-semibold mb-2">AND WE WILL GET BACK TO YOU.</p>
//               <div className="border-b-2 border-green-400 w-16 mb-6"></div>
//             </div>
//             <form className="space-y-4 flex-grow">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                   className="p-3 bg-gray-100 w-full rounded outline-none"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                   className="p-3 bg-gray-100 w-full rounded outline-none"
//                 />
//               </div>
//               <input
//                 type="email"
//                 placeholder="Email"
//                 className="p-3 bg-gray-100 w-full rounded outline-none"
//               />
//               <input
//                 type="text"
//                 placeholder="Subject"
//                 className="p-3 bg-gray-100 w-full rounded outline-none"
//               />
//               <textarea
//                 placeholder="Message"
//                 rows="4"
//                 className="p-3 bg-gray-100 w-full rounded outline-none resize-none"
//               ></textarea>
//               <button
//                 type="submit"
//                 className="bg-green-700 text-white px-6 py-2 rounded font-semibold hover:bg-green-600"
//               >
//                 SUBMIT
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-green-900 text-white py-8 mt-12 px-20">
//         <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
//           <div>
//             <div className="flex items-center space-x-2">
//               <img
//                 src="https://img.icons8.com/ios-filled/24/000000/forest.png"
//                 alt="logo"
//               />
//               <span className="font-bold text-black-600">GreenTrack</span>
//             </div>
//             <p className="mt-2">410-555 W Hastings St, Vancouver, BC</p>
//             <p className="mt-1">admin@greentrack.com</p>
//           </div>

//           <div>
//             <h3 className="text-lg font-bold">Our Website</h3>
//             <ul className="mt-2 space-y-2">
//               <li>
//                 <a href="#" className="hover:text-green-400">
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-green-400">
//                   About
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-green-400">
//                   Careers
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-green-400">
//                   Blog
//                 </a>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-bold">Developed By</h3>
//             <ul className="mt-2 space-y-2">
//               <li>
//                 <a
//                   href="https://www.linkedin.com/in/fariha-jahan-b05114332"
//                   className="hover:text-green-400"
//                 >
//                   Fariha Jahan
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://www.linkedin.com/in/isma-binte-shafik-a58b0a293"
//                   className="hover:text-green-400"
//                 >
//                   Isma Binte Shafik
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://www.linkedin.com/in/nusrat-hossain-885126332"
//                   className="hover:text-green-400"
//                 >
//                   Nusrat Hossain
//                 </a>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-bold">Follow Us</h3>
//             <div className="mt-2 flex space-x-4">
//               <a href="#">
//                 <i className="fa-brands fa-twitter hover:text-green-400"></i>
//               </a>
//               <a href="#">
//                 <i className="fa-brands fa-facebook-f"></i>
//               </a>
//               <a href="#">
//                 <i className="fa-brands fa-github"></i>
//               </a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default Home;
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Swiper from "swiper";
import "./responsive.css";
import FlipCard from "./flip";

// --- Reusable Animation Variants ---
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.2, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 }
  }
};

const globeAnimation = {
  y: ["-10px", "10px"],
  transition: {
    y: { duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
  }
};

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
      },
      breakpoints: {
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }, []);

  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-white font-sans">
      {/* Navbar */}
      <header className="navbar flex justify-between items-center p-4 bg-green-100 shadow-md">
        <div className="flex items-center space-x-2">
          {/* Logo Icon */}
          <img
            src="https://img.icons8.com/ios-filled/24/000000/forest.png"
            alt="logo"
          />
          {/* Logo Text */}
          <div className="text-2xl font-bold text-green-700">GreenTrack</div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#home" className="text-gray-800 hover:text-green-600">
            Home
          </a>
          <Link to="/about" className="text-gray-800 hover:text-green-600">
            About
          </Link>
          <a href="#features" className="text-gray-800 hover:text-green-600">
            Features
          </a>
          <Link to="/contact" className="text-gray-800 hover:text-green-600">
            Contact
          </Link>
          <Link to="/signup">
            <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition duration-300 ease-in-out">
              Get Started
            </button>
          </Link>
        </nav>

        {/* Hamburger Icon (Mobile) */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col bg-white text-center px-4 py-2 shadow-md md:hidden"
        >
          <a href="#home" className="py-2 hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Home</a>
          <Link to="/about" className="py-2 hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>About</Link>
          <a href="#features" className="py-2 hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Features</a>
          <Link to="/contact" className="py-2 hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <Link to="/login" className="py-2 hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Get Started</Link>
        </motion.div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative text-gray-800 flex flex-col-reverse md:flex-row items-center px-8 md:px-16 py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-green-100 to-transparent"></div>
        <motion.div className="relative z-10 md:w-1/2" initial="initial" whileInView="whileInView" viewport={fadeInUp.viewport} variants={staggerContainer}>
          <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">TRACK YOUR CARBON FOOTPRINT & SWITCH TO RENEWABLE ENERGY</motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-2">Welcome to GreenTrack, your comprehensive platform for monitoring and reducing your carbon footprint</motion.p>
          <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8">With GreenTrack, you can easily track your energy consumption, transportation habits, and other carbon-generating activities</motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/calculator" className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-lg hover:shadow-xl hover:shadow-emerald-300/80 transform hover:-translate-y-1.5 transition-all duration-300">Calculate My Footprint</Link>
            <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-xl text-emerald-600 font-bold bg-transparent border-2 border-emerald-500 hover:bg-emerald-500 hover:text-white transition-all duration-300">Start Now</Link>
          </motion.div>
        </motion.div>
        <motion.div className="relative z-10 md:w-1/2 flex justify-center mb-12 md:mb-0" animate={globeAnimation}>
          <img src="/images/Globe.png" alt="Earth" className="max-w-sm md:max-w-md drop-shadow-2xl" />
        </motion.div>
      </section>

      {/* About Section */}
      <motion.section id="about" className="bg-gray-50 py-20 md:py-28" initial="initial" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}>
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-12">ABOUT GREENTRACK</h2>
        <motion.div className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto text-green-800" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}>
          <motion.div variants={fadeInUp} className="flex flex-col gap-6"><FlipCard imgSrc="images/carbon-footprint.png" title="Carbon Calculator" backText="Calculates your CO₂ impact based on lifestyle and activities." bgColor="bg-emerald-500" /><Link to="/chatbot"><FlipCard imgSrc="images/smaremission.png" title="Smart Emission Insight" backText="Get AI-powered analytics on your carbon emissions." bgColor="bg-[#5D9772]" /></Link></motion.div>
          <motion.div variants={fadeInUp} className="my-11"><FlipCard imgSrc="images/oil-and-gas.png" title="Energy Explore" backText="Discover where your energy comes from and its impact." bgColor="bg-white" className="w-52 h-36" /></motion.div>
          <motion.div variants={fadeInUp} className="flex flex-col gap-6"><FlipCard imgSrc="images/evolution.png" title="Eco Progress Tracker" backText="Track your sustainability journey and goals." bgColor="bg-emerald-600" /><FlipCard imgSrc="images/award.png" title="Eco Achievements" backText="Earn badges for your eco-friendly actions." bgColor="bg-white" /></motion.div>
        </motion.div>
        <motion.div variants={fadeInUp} className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-6 shadow-lg hover:shadow-2xl hover:shadow-emerald-300/50 rounded-lg mt-16 flex flex-col items-center max-w-md mx-auto transition-all duration-300 transform hover:scale-105 cursor-pointer">
          <h3 className="text-lg font-semibold">Join the Green Movement</h3>
        </motion.div>
      </motion.section>

      {/* Why Choose Us Section */}
      <motion.section id="features" className="bg-green-100 py-20 md:py-28" initial="initial" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}>
        <div className="flex flex-col md:flex-row items-center justify-evenly md:gap-x-12 max-w-6xl mx-auto px-6">
          <motion.div className="md:w-2/3 text-left" initial={{opacity: 0, x: -50}} whileInView={{opacity: 1, x: 0}} transition={{duration: 1}} viewport={{once: true}}>
            <h2 className="text-3xl font-bold mb-6 text-green-700">Why Choose Us</h2>
            <p className="text-lg leading-relaxed text-gray-700">At <strong>Greentrack</strong>, we make sustainability simple and impactful. Our platform empowers individuals and businesses to track their carbon footprint, gain AI-driven insights, and make climate-conscious decisions effortlessly. Whether you're looking to reduce emissions, make smarter environmental choices, or join a like-minded community, Greentrack helps you drive meaningful change—one step at a time. 🌍🌱</p>
          </motion.div>
          <motion.div className="md:w-1/3 flex justify-center mt-6 md:mt-0" initial={{opacity: 0, scale: 0.8}} whileInView={{opacity: 1, scale: 1}} transition={{duration: 1, delay: 0.2}} viewport={{once: true}}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-emerald-200/50 transition-transform duration-500 hover:scale-105">
              <img src="images/us.jpg" alt="Why Choose Us" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-800/60 to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section id="contact" className="bg-white w-full px-6 md:px-20 py-16 max-w-7xl mx-auto" initial="initial" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}>
        <div className="flex flex-col md:flex-row gap-8 items-stretch max-w-7xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden md:w-1/3 w-full min-h-[400px] flex items-center justify-center shadow-lg transition-transform duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('images/contact.png')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-emerald-800/40"></div>
            <div className="relative z-10 text-white p-10 space-y-6">
              <h2 className="text-3xl font-bold">Contact Us</h2>
              <div className="space-y-4 text-emerald-100">
                <div className="flex items-start space-x-3"><span>📍</span><p>4871 Renwick, Holtsville, New York</p></div>
                <div className="flex items-start space-x-3"><span>✉</span><p>anymail@mail.com</p></div>
                <div className="flex items-start space-x-3"><span>📞</span><p>+1 234 567 890</p></div>
                <div className="flex items-start space-x-3"><span>🗓</span><p>Mon - Fri: 9 AM - 6 PM</p></div>
              </div>
            </div>
          </div>
          <div className="bg-white p-10 flex-1 flex flex-col justify-between rounded-2xl border border-gray-100 shadow-lg text-black transition-shadow duration-300 hover:shadow-2xl hover:shadow-emerald-200/50">
            <div>
              <h2 className="text-2xl font-bold mb-2">Get In Touch With Us</h2>
              <p className="font-semibold text-gray-500 mb-2">AND WE WILL GET BACK TO YOU.</p>
              <div className="border-b-2 border-emerald-400 w-16 mb-6"></div>
            </div>
            <form className="space-y-4 flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="p-3 bg-gray-100 w-full rounded-lg outline-none transition-all duration-300 focus:ring-2 focus:ring-emerald-400 focus:shadow-lg" />
                <input type="text" placeholder="Last Name" className="p-3 bg-gray-100 w-full rounded-lg outline-none transition-all duration-300 focus:ring-2 focus:ring-emerald-400 focus:shadow-lg" />
              </div>
              <input type="email" placeholder="Email" className="p-3 bg-gray-100 w-full rounded-lg outline-none transition-all duration-300 focus:ring-2 focus:ring-emerald-400 focus:shadow-lg" />
              <input type="text" placeholder="Subject" className="p-3 bg-gray-100 w-full rounded-lg outline-none transition-all duration-300 focus:ring-2 focus:ring-emerald-400 focus:shadow-lg" />
              <textarea placeholder="Message" rows="4" className="p-3 bg-gray-100 w-full rounded-lg outline-none resize-none transition-all duration-300 focus:ring-2 focus:ring-emerald-400 focus:shadow-lg"></textarea>
              <button type="submit" className="w-full py-3 px-6 rounded-lg text-white font-bold bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">SUBMIT</button>
            </form>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-900 to-green-950 text-white py-12 mt-12 px-8 md:px-20">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2">
              <img src="https://img.icons8.com/ios-filled/24/ffffff/forest.png" alt="logo" />
              <span className="font-bold text-white">GreenTrack</span>
            </div>
            <p className="mt-2 text-emerald-200">410-555 W Hastings St, Vancouver, BC</p>
            <p className="mt-1 text-emerald-200">admin@greentrack.com</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Our Website</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-emerald-200 hover:text-white transition-colors">Home</a></li>
              <li><Link to="/about" className="text-emerald-200 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="text-emerald-200 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold">Developed By</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="https://www.linkedin.com/in/fariha-jahan-b05114332" className="text-emerald-200 hover:text-white transition-colors">Fariha Jahan</a></li>
              <li><a href="https://www.linkedin.com/in/isma-binte-shafik-a58b0a293" className="text-emerald-200 hover:text-white transition-colors">Isma Binte Shafik</a></li>
              <li><a href="https://www.linkedin.com/in/nusrat-hossain-885126332" className="text-emerald-200 hover:text-white transition-colors">Nusrat Hossain</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-emerald-200 hover:text-white transform hover:scale-125 transition-transform"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="text-emerald-200 hover:text-white transform hover:scale-125 transition-transform"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="text-emerald-200 hover:text-white transform hover:scale-125 transition-transform"><i className="fa-brands fa-github"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;