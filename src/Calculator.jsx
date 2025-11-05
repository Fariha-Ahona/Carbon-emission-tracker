// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// function Calculator() {
//   const [activeTab, setActiveTab] = useState("profile");
//   const [distance, setDistance] = useState(0);
//   const [wasteBags, setWasteBags] = useState(0);
//   const [grocerySpend, setGrocerySpend] = useState(0);
//   const [clothes, setClothes] = useState(0);
//   const [screenHours, setScreenHours] = useState(0);
//   const [internetHours, setInternetHours] = useState(0);

//   const [submissionStatus, setSubmissionStatus] = useState("");

//   const handleSubmit = async () => {
//     const payload = {
//       distance,
//       wasteBags,
//       grocerySpend,
//       clothes,
//       screenHours,
//       internetHours,
//     };

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/users/signup/", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       if (response.ok) {
//         setSubmissionStatus("✅ Data submitted successfully!");
//       } else {
//         const errorData = await response.json();
//         setSubmissionStatus(`❌ Submission failed: ${errorData.message || "Unknown error"}`);
//       }
//     } catch (error) {
//       setSubmissionStatus(`❌ Network error: ${error.message}`);
//     }
//   };

//   const tabClass = (tab) =>
//     `text-purple-600 font-medium px-3 py-2 rounded transition duration-300 ease-in-out hover:bg-purple-100 hover:text-purple-800 ${
//       activeTab === tab ? "border-b-4 border-green-500" : ""
//     }`;

//   const commonInputClass =
//     "w-full p-2 bg-white text-gray-800 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400";

//   const renderContent = () => {
//     const boxClass =
//       "p-6 bg-white text-gray-800 rounded-xl shadow-xl w-full max-w-2xl border border-green-200";

//     return (
//       <div className={boxClass}>
//         {activeTab === "profile" && (
//           <>
//             <h2 className="text-xl font-semibold text-green-700 mb-4">Personal Info</h2>
//             <label className="block mb-1">Weight (kg)</label>
//             <input type="text" className={commonInputClass} placeholder="160" />
//             <label className="block mt-4 mb-1">Height (cm)</label>
//             <input type="text" className={commonInputClass} placeholder="75" />
//             <label className="block mt-4 mb-1">Gender</label>
//             <select className={commonInputClass}>
//               <option>female</option>
//               <option>male</option>
//             </select>
//             <label className="block mt-4 mb-1">Diet</label>
//             <select className={commonInputClass}>
//               <option>omnivore</option>
//               <option>vegan</option>
//               <option>vegetarian</option>
//             </select>
//             <label className="block mt-4 mb-1">Social Activity</label>
//             <select className={commonInputClass}>
//               <option>never</option>
//               <option>rarely</option>
//               <option>often</option>
//             </select>
//             <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
//               Did You Know
//             </button>
//           </>
//         )}

        // {activeTab === "travel" && (
        //   <>
        //     <h2 className="text-xl font-semibold text-green-700 mb-4">Travel Habits</h2>
        //     <label className="block mb-1">Transportation</label>
        //     <input type="text" className={commonInputClass} defaultValue="public" />
        //     <label className="block mt-4 mb-1">Monthly Distance (km)</label>
        //     <input
        //       type="range"
        //       min="0"
        //       max="5000"
        //       value={distance}
        //       onChange={(e) => setDistance(e.target.value)}
        //       className="w-full"
        //     />
        //     <div className="text-right text-sm font-medium">{distance} km</div>
        //     <label className="block mt-4 mb-1">Flights Last Month</label>
        //     <select className={commonInputClass}>
        //       <option>never</option>
        //       <option>once</option>
        //       <option>multiple times</option>
        //     </select>
        //     <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
        //       Did You Know
        //     </button>
        //   </>
        // )}

// {activeTab === "waste" && (
//   <>
//     <h2 className="text-xl font-semibold text-green-700 mb-4">Waste Details</h2>
//     <label className="block mb-1">Bag Size</label>
//     <select className={commonInputClass}>
//       <option>small</option>
//       <option>medium</option>
//       <option>large</option>
//     </select>
//     <label className="block mt-4 mb-1">Bags Per Week</label>
//     <input
//       type="range"
//       min="0"
//       max="10"
//       value={wasteBags}
//       onChange={(e) => setWasteBags(e.target.value)}
//       className="w-full"
//     />
//     <div className="text-right text-sm font-medium">{wasteBags} bags</div>
//     <label className="block mt-4 mb-1">Do You Recycle?</label>
//     <select className={commonInputClass}>
//       <option>Yes</option>
//       <option>No</option>
//     </select>
//     <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
//       Did You Know
//     </button>
//   </>
// )}

// {
//   activeTab === "energy" && (
//     <>
//       <h2 className="text-xl font-semibold text-green-700 mb-4">
//         Energy Usage
//       </h2>
//       <label className="block mb-1">Heating Source</label>
//       <select className={commonInputClass}>
//         <option>natural gas</option>
//         <option>electricity</option>
//         <option>wood</option>
//       </select>
//       <label className="block mt-4 mb-1">Cooking System</label>
//       <select className={commonInputClass}>
//         <option>gas</option>
//         <option>electric</option>
//         <option>solar</option>
//       </select>
//       <label className="block mt-4 mb-1">Energy Efficient?</label>
//       <select className={commonInputClass}>
//         <option>Yes</option>
//         <option>No</option>
//       </select>
//       <label className="block mt-4 mb-1">PC/TV Hours Daily</label>
//       <input
//         type="range"
//         min="0"
//         max="24"
//         value={screenHours}
//         onChange={(e) => setScreenHours(e.target.value)}
//         className="w-full"
//       />
//       <div className="text-right text-sm font-medium">{screenHours} hrs</div>
//       <label className="block mt-4 mb-1">Internet Usage Daily</label>
//       <input
//         type="range"
//         min="0"
//         max="24"
//         value={internetHours}
//         onChange={(e) => setInternetHours(e.target.value)}
//         className="w-full"
//       />
//       <div className="text-right text-sm font-medium">{internetHours} hrs</div>
//       <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
//         Did You Know
//       </button>
//     </>
//   );
// }

//         {activeTab === "consumption" && (
//           <>
//             <h2 className="text-xl font-semibold text-green-700 mb-4">Consumption</h2>
//             <label className="block mb-1">Shower Frequency</label>
//             <select className={commonInputClass}>
//               <option>daily</option>
//               <option>every other day</option>
//               <option>weekly</option>
//             </select>
//             <label className="block mt-4 mb-1">Grocery Spend ($)</label>
//             <input
//               type="range"
//               min="0"
//               max="500"
//               value={grocerySpend}
//               onChange={(e) => setGrocerySpend(e.target.value)}
//               className="w-full"
//             />
//             <div className="text-right text-sm font-medium">${grocerySpend}</div>
//             <label className="block mt-4 mb-1">Clothes Bought</label>
//             <input
//               type="range"
//               min="0"
//               max="30"
//               value={clothes}
//               onChange={(e) => setClothes(e.target.value)}
//               className="w-full"
//             />
//             <div className="text-right text-sm font-medium">{clothes}</div>
//             <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
//               Did You Know
//             </button>
//           </>
//         )}

//         {/* Submit Button (works on any tab) */}
//         <button
//           onClick={handleSubmit}
//           className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-full transition duration-200"
//         >
//           Submit All Data
//         </button>
//         {submissionStatus && (
//           <div className="mt-3 text-sm text-center text-green-800">{submissionStatus}</div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-green-50">
//       {/* Navbar */}
//       <header className="w-full bg-white border-b border-green-200 px-6 py-4 flex justify-between items-center shadow-sm">
//         <div className="flex items-center space-x-2">
//           <img
//             src="https://img.icons8.com/ios-filled/24/000000/forest.png"
//             alt="logo"
//           />
//           <div className="text-2xl font-bold text-green-700">GreenTrack</div>
//         </div>
//         <nav className="space-x-6 text-sm sm:text-base">
//           <Link to="/" className="text-green-800 hover:text-green-600">Home</Link>
//           <Link to="/calculator" className="text-green-800 hover:text-green-600">Calculator</Link>
//           <button onClick={() => alert("You have logged out.")} className="text-green-800 hover:text-green-600">Logout</button>
//         </nav>
//       </header>

//       {/* Tabs */}
//       <div className="flex justify-center gap-6 py-6">
//         {["profile", "travel", "waste", "energy", "consumption"].map((tab) => (
//           <button key={tab} onClick={() => setActiveTab(tab)} className={tabClass(tab)}>
//             {tab === "profile" && "👤 Personal"}
//             {tab === "travel" && "🚗 Travel"}
//             {tab === "waste" && "🗑 Waste"}
//             {tab === "energy" && "⚡ Energy"}
//             {tab === "consumption" && "🌿 Consumption"}
//           </button>
//         ))}
//       </div>

//       {/* Form Panel */}
//       <div className="flex justify-center pb-12">{renderContent()}</div>
//     </div>
//   );
// }

// export default Calculator;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate instead of useHistory

function Calculator() {
  const [activeTab, setActiveTab] = useState("profile");
  const [distance, setDistance] = useState(0);
  const [wasteBags, setWasteBags] = useState(0);
  const [grocerySpend, setGrocerySpend] = useState(0);
  const [clothes, setClothes] = useState(0);
  const [screenHours, setScreenHours] = useState(0);
  const [internetHours, setInternetHours] = useState(0);
  const [carbonEmission, setCarbonEmission] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState("");

  const navigate = useNavigate();
  // Calculate Carbon Emission
  const calculateEmission = () => {
    let emission = 0;
    emission += distance * 0.2; // 0.2 kg CO2 per km for transport
    emission += wasteBags * 0.5; // 0.5 kg CO2 per bag
    emission += grocerySpend * 0.02; // 0.02 kg CO2 per $ spent on groceries
    emission += clothes * 0.1; // 0.1 kg CO2 per clothing item
    emission += screenHours * 0.05; // 0.05 kg CO2 per hour on screen
    emission += internetHours * 0.03; // 0.03 kg CO2 per hour of internet usage

    return emission;
  };

  // Handle form submission (no login/signup, just calculation)
  const handleSubmit = async () => {
    const emission = calculateEmission();
    setCarbonEmission(emission); // Store calculated emission

    // Display notification if carbon emission exceeds a threshold
    if (emission > 200) {
      alert(
        `Your Carbon emission is ${emission}kg, which can affect the weather on a daily basis. Sign up to track and reduce it!`
      );
      navigate("/signup"); // Redirect to signup page
    } else {
      setSubmissionStatus("✅ Your carbon emission is within a healthy range.");
    }
  };

  const tabClass = (tab) =>
    `text-purple-600 font-medium px-3 py-2 rounded transition duration-300 ease-in-out hover:bg-purple-100 hover:text-purple-800 ${
      activeTab === tab ? "border-b-4 border-green-500" : ""
    }`;

  const commonInputClass =
    "w-full p-2 bg-white text-gray-800 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400";

  const renderContent = () => {
    const boxClass =
      "p-6 bg-white text-gray-800 rounded-xl shadow-xl w-full max-w-2xl border border-green-200";

    return (
      <div className={boxClass}>
        {activeTab === "profile" && (
          <>
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Personal Info
            </h2>
            <label className="block mb-1">Weight (kg)</label>
            <input type="text" className={commonInputClass} placeholder="160" />
            <label className="block mt-4 mb-1">Height (cm)</label>
            <input type="text" className={commonInputClass} placeholder="75" />
            <label className="block mt-4 mb-1">Gender</label>
            <select className={commonInputClass}>
              <option>female</option>
              <option>male</option>
            </select>
            <label className="block mt-4 mb-1">Diet</label>
            <select className={commonInputClass}>
              <option>omnivore</option>
              <option>vegan</option>
              <option>vegetarian</option>
            </select>
            <label className="block mt-4 mb-1">Social Activity</label>
            <select className={commonInputClass}>
              <option>never</option>
              <option>rarely</option>
              <option>often</option>
            </select>
          </>
        )}

        {activeTab === "travel" && (
          <>
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Travel Habits
            </h2>
            <label className="block mb-1">Transportation</label>
            <input
              type="text"
              className={commonInputClass}
              defaultValue="public"
            />
            <label className="block mt-4 mb-1">Monthly Distance (km)</label>
            <input
              type="range"
              min="0"
              max="5000"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="w-full"
            />
            <div className="text-right text-sm font-medium">{distance} km</div>
          </>
        )}
        {activeTab === "waste" && (
          <>
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Waste Details
            </h2>
            <label className="block mb-1">Bag Size</label>
            <select className={commonInputClass}>
              <option>small</option>
              <option>medium</option>
              <option>large</option>
            </select>
            <label className="block mt-4 mb-1">Bags Per Week</label>
            <input
              type="range"
              min="0"
              max="10"
              value={wasteBags}
              onChange={(e) => setWasteBags(e.target.value)}
              className="w-full"
            />
            <div className="text-right text-sm font-medium">
              {wasteBags} bags
            </div>
            <label className="block mt-4 mb-1">Do You Recycle?</label>
            <select className={commonInputClass}>
              <option>Yes</option>
              <option>No</option>
            </select>
            <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
              Did You Know
            </button>
          </>
        )}

        {activeTab === "energy" && (
          <>
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Energy Usage
            </h2>
            <label className="block mb-1">Heating Source</label>
            <select className={commonInputClass}>
              <option>natural gas</option>
              <option>electricity</option>
              <option>wood</option>
            </select>
            <label className="block mt-4 mb-1">Cooking System</label>
            <select className={commonInputClass}>
              <option>gas</option>
              <option>electric</option>
              <option>solar</option>
            </select>
            <label className="block mt-4 mb-1">Energy Efficient?</label>
            <select className={commonInputClass}>
              <option>Yes</option>
              <option>No</option>
            </select>
            <label className="block mt-4 mb-1">PC/TV Hours Daily</label>
            <input
              type="range"
              min="0"
              max="24"
              value={screenHours}
              onChange={(e) => setScreenHours(e.target.value)}
              className="w-full"
            />
            <div className="text-right text-sm font-medium">
              {screenHours} hrs
            </div>
            <label className="block mt-4 mb-1">Internet Usage Daily</label>
            <input
              type="range"
              min="0"
              max="24"
              value={internetHours}
              onChange={(e) => setInternetHours(e.target.value)}
              className="w-full"
            />
            <div className="text-right text-sm font-medium">
              {internetHours} hrs
            </div>
            <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
              Did You Know
            </button>
          </>
        )}

        {activeTab === "consumption" && (
          <>
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Consumption
            </h2>
            <label className="block mb-1">Shower Frequency</label>
            <select className={commonInputClass}>
              <option>daily</option>
              <option>every other day</option>
              <option>weekly</option>
            </select>
            <label className="block mt-4 mb-1">Grocery Spend ($)</label>
            <input
              type="range"
              min="0"
              max="500"
              value={grocerySpend}
              onChange={(e) => setGrocerySpend(e.target.value)}
              className="w-full"
            />
            <div className="text-right text-sm font-medium">
              ${grocerySpend}
            </div>
            <label className="block mt-4 mb-1">Clothes Bought</label>
            <input
              type="range"
              min="0"
              max="30"
              value={clothes}
              onChange={(e) => setClothes(e.target.value)}
              className="w-full"
            />
            <div className="text-right text-sm font-medium">{clothes}</div>
            <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition duration-200">
              / Did You Know
            </button>
          </>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-full transition duration-200"
        >
          Submit All Data
        </button>
        {submissionStatus && (
          <div className="mt-3 text-sm text-center text-green-800">
            {submissionStatus}
          </div>
        )}
        {carbonEmission && (
          <div className="mt-4 text-center text-lg text-gray-700">
            <strong>Your Carbon Emission: {carbonEmission} kg</strong>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-green-50">
      {/* Navbar */}
      <header className="w-full bg-white border-b border-green-200 px-6 py-4 flex justify-between items-center shadow-sm">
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
          <button
            onClick={() => alert("You have logged out.")}
            className="text-green-800 hover:text-green-600"
          >
            Logout
          </button>
        </nav>
      </header>

      {/* Tabs */}
      <div className="flex justify-center gap-6 py-6">
        {["profile", "travel", "waste", "energy", "consumption"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={tabClass(tab)}
          >
            {tab === "profile" && "👤 Personal"}
            {tab === "travel" && "🚗 Travel"}
            {tab === "waste" && "🗑 Waste"}
            {tab === "energy" && "⚡ Energy"}
            {tab === "consumption" && "🌿 Consumption"}
          </button>
        ))}
      </div>

      {/* Form Panel */}
      <div className="flex justify-center pb-12">{renderContent()}</div>
    </div>
  );
}

export default Calculator;
