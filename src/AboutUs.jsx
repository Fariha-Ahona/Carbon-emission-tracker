import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for the Navbar
import { motion } from 'framer-motion';

// --- Reusable Navbar Component ---
// For best practice, this should be in its own file (e.g., src/components/Navbar.jsx)
// But for simplicity, I'm including it here. You can also import it if you've already created it.
function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="w-full bg-white border-b border-green-200 px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <img
          src="https://img.icons8.com/ios-filled/24/000000/forest.png"
          alt="logo"
        />
        <div className="text-2xl font-bold text-green-700">GreenTrack</div>
      </div>
      <nav className="space-x-6 text-sm sm:text-base">
        <Link to="/" className="text-green-800 hover:text-green-600">
          Home
        </Link>
        <Link
          to="/calculator"
          className="text-green-800 hover:text-green-600"
        >
          Calculator
        </Link>
        {/* You can add a conditional check here if you want to show Logout only when logged in */}
        <button
          onClick={handleLogout}
          className="text-green-800 hover:text-green-600"
        >
          Logout
        </button>
      </nav>
    </header>
  );
}


// --- ICONS (No changes here) ---
const FreshnessIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg> );
const TrustIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 19.5a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg> );
const SustainabilityIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-4.991-2.691V5.25a2.25 2.25 0 00-2.25-2.25h-4.5a2.25 2.25 0 00-2.25 2.25v6.703" /></svg> );
const InnovationIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> );
const VisionIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg> );
const MissionIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" /></svg> );

// --- Main AboutUs Page Component ---

function AboutUs() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeInOut" }
  };

  const values = [ { icon: <FreshnessIcon /> }, { icon: <TrustIcon /> }, { icon: <SustainabilityIcon /> }, { icon: <InnovationIcon /> } ];
  
  // --- MODIFICATION: Reduced to 3 team members ---
  const teamMembers = [
    { name: 'Fariha Jahan', role: 'Project Lead & Backend Developer', desc: 'Driving the technical vision and building the core functionalities of GreenTrack.', img: '/images/Fariha.jpg' }, // Example update
    { name: 'Isma Binte Shafik', role: 'UI/UX Designer', desc: 'Crafting the user-friendly and visually appealing interface for a seamless user experience.', img: '/images/isma.jpg' },
    { name: 'Nusrat Hossain', role: ' Frontend Developer', desc: 'Ensuring the database and server logic are robust, secure, and efficient.', img: '/images/nusrat.jpg' },
  ];

  return (
    <div className="bg-white text-gray-800 overflow-x-hidden">
      {/* --- MODIFICATION: Added the Navbar at the top --- */}
      <Navbar />

      {/* Sections 1, 2, and 3 are unchanged */}
      <motion.section className="relative h-80 md:h-96" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <div className="absolute inset-0"><img src="/images/about-hero.jpg" alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-emerald-50/80 via-emerald-800/30 to-transparent"></div></div>
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-4"><motion.h1 variants={fadeInUp} initial="initial" animate="animate" className="text-4xl md:text-6xl text-green-700 font-bold leading-tight drop-shadow-lg">Empowering Change.</motion.h1><motion.h2 variants={fadeInUp} initial="initial" animate="animate" transition={{...fadeInUp.transition, delay: 0.2}} className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">Nourishing Our Planet.</motion.h2></div>
      </motion.section>

      <motion.section className="py-20 md:py-28" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div><h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Story</h2><div className="w-24 h-1.5 bg-emerald-500 mt-3 mb-6 rounded"></div><p className="text-lg text-gray-600 leading-relaxed">"Born out of a passion for sustainability, GreenTrack empowers individuals to understand and reduce their carbon footprint. We believe in transparent data, fostering eco-conscious habits, and creating a community dedicated to a healthier planet."</p><div className="mt-10"><Link to="/calculator" className="inline-block bg-emerald-500 text-white font-bold py-4 px-10 rounded-lg hover:bg-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">Calculate Your Footprint</Link></div></div>
          <div className="grid grid-cols-2 gap-4"><img src="/images/about.jpeg" alt="Nature" className="rounded-2xl shadow-lg object-cover w-full h-full col-span-1 row-span-2 transform transition-transform duration-500 hover:scale-105" /><img src="/images/Style.jpg" alt="Community" className="rounded-2xl shadow-lg object-cover w-full h-48 transform transition-transform duration-500 hover:scale-105" /><img src="/images/us.jpg" alt="Technology" className="rounded-2xl shadow-lg object-cover w-full h-48 transform transition-transform duration-500 hover:scale-105" /></div>
        </div>
      </motion.section>

      <motion.section className="bg-gray-50 py-20 md:py-28" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><p className="text-sm font-semibold text-emerald-600 tracking-widest uppercase">Our Values</p><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Identity, Vision and Values</h2></div>
        <div className="relative max-w-6xl mx-auto mt-16 px-4">
          <div className="bg-emerald-500 rounded-2xl shadow-lg p-8 flex justify-around items-center text-white">{values.map((value, index) => (<motion.div key={index} className="transform transition-transform duration-300 hover:scale-125 cursor-pointer" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 * index }} viewport={{ once: true }}>{value.icon}</motion.div>))}</div>
          <motion.div className="relative -mt-16 mx-auto max-w-4xl" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }} viewport={{ once: true }}>
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 transition-all duration-300 hover:shadow-emerald-200/50 hover:-translate-y-2"><div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8"><div className="flex items-start space-x-4"><div><VisionIcon /></div><div><h3 className="text-2xl font-bold text-gray-900">Vision</h3><p className="mt-2 text-gray-600 leading-relaxed">To be the leading platform for personal environmental action, fostering a global community of conscious consumers.</p></div></div><div className="flex items-start space-x-4"><div><MissionIcon /></div><div><h3 className="text-2xl font-bold text-gray-900">Mission</h3><p className="mt-2 text-gray-600 leading-relaxed">To provide simple, engaging, and data-driven tools that empower everyone to build sustainable habits.</p></div></div></div></div>
          </motion.div>
        </div>
      </motion.section>

      {/* Meet Our Team Section */}
      <motion.section 
        className="bg-white py-20 md:py-28"
        variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-emerald-600 tracking-widest uppercase">Our Experts</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Meet Our Team</h2>
          {/* --- MODIFICATION: Centering the grid for 3 members --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={member.name} 
                className="group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                <div className="flex flex-col items-center text-center p-6 rounded-2xl transition-all duration-300 ease-in-out group-hover:bg-emerald-50 group-hover:shadow-lg">
                  <div className="relative w-40 h-40 mb-6">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="absolute inset-0 w-full h-full rounded-full object-cover shadow-lg transition-opacity duration-300 ease-in-out opacity-0 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 w-full h-full rounded-full bg-white shadow-md flex items-center justify-center transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-0">
                      <span className="text-gray-400 font-semibold tracking-widest uppercase">{member.name}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-xl text-gray-900">{member.name}</h3>
                  <p className="text-emerald-600 font-semibold mt-1">{member.role}</p>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default AboutUs;