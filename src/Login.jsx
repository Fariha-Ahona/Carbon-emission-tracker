
// // // import { Link, useNavigate } from "react-router-dom";
// // // import React, { useState } from "react";
// // // import axios from "axios";

// // // function Login() {
// // //   const navigate = useNavigate();
// // //   const [form, setForm] = useState({ email: "", password: "" });
// // //   const [error, setError] = useState("");

// // //   const handleChange = (e) =>
// // //     setForm({ ...form, [e.target.name]: e.target.value });

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setError("");

// // //     try {
// // //       const res = await axios.post("http://127.0.0.1:8000/api/users/login/", {
// // //         email: form.email,
// // //         password: form.password,
// // //       });

// // //       localStorage.setItem("token", res.data.token);
// // //       alert("Login successful!");
// // //       navigate("/eco-tracker");
// // //     } catch (err) {
// // //       setError(err.response?.data?.error || "Invalid credentials");
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-green-50 flex items-center justify-center px-4 transition-all duration-500">
// // //       <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl grid grid-cols-1 md:grid-cols-2 overflow-hidden animate-fade-in">
// // //         {/* Left: Form */}
// // //         <div className="p-10">
// // //           <div className="text-center mb-6">
// // //             <img
// // //               src="images/evolution.png"
// // //               alt="Logo"
// // //               className="mx-auto w-24 hover:scale-110 transition-transform duration-300"
// // //             />
// // //             <h4 className="text-2xl text-green-900 font-semibold mt-4">
// // //               We are The GreenTrack Team
// // //             </h4>
// // //           </div>

// // //           <p className="text-gray-600 mb-4 text-center">
// // //             Please login to your account
// // //           </p>

// // //           <form className="space-y-4" onSubmit={handleSubmit}>
// // //             <input
// // //               type="email"
// // //               name="email"
// // //               value={form.email}
// // //               onChange={handleChange}
// // //               placeholder="Email address"
// // //               className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
// // //               required
// // //             />
// // //             <input
// // //               type="password"
// // //               name="password"
// // //               value={form.password}
// // //               onChange={handleChange}
// // //               placeholder="Password"
// // //               className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
// // //               required
// // //             />

// // //             {error && <p className="text-red-500 text-sm">{error}</p>}

// // //             <button
// // //               type="submit"
// // //               className="w-full bg-green-700 hover:bg-green-800 transition-all duration-200 text-white py-2 rounded font-semibold shadow hover:shadow-lg"
// // //             >
// // //               Sign in
// // //             </button>

// // //             <div className="text-right">
// // //               <a
// // //                 href="#"
// // //                 className="text-sm text-green-600 hover:underline hover:text-green-800 transition"
// // //               >
// // //                 Forgot password?
// // //               </a>
// // //             </div>
// // //           </form>

// // //           <div className="text-center mt-6">
// // //             <p className="text-green-600 text-sm">
// // //               Don't have an account?{" "}
// // //               <Link
// // //                 to="/signup"
// // //                 className="text-green-700 hover:underline hover:text-green-900 font-medium transition"
// // //               >
// // //                 Sign up
// // //               </Link>
// // //             </p>
// // //           </div>
// // //         </div>

// // //         {/* Right: Info */}
// // //         <div className="bg-gradient-to-br from-green-700 to-green-900 text-center text-white p-10 flex items-center transition-all duration-500">
// // //           <div className="animate-slide-in">
// // //             <h4 className="text-2xl font-semibold mb-4">
// // //               We are more than just a company
// // //             </h4>
// // //             <p className="text-sm leading-relaxed">
// // //               We make sustainability simple and impactful. Our platform empowers
// // //               individuals and businesses to track their carbon footprint, gain
// // //               AI-driven insights, and make climate-conscious decisions
// // //               effortlessly.
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default Login;
// // import { Link, useNavigate } from "react-router-dom";
// // import React, { useState } from "react";
// // import axios from "axios";

// // function Login() {
// //   const navigate = useNavigate();
// //   const [form, setForm] = useState({ email: "", password: "" });
// //   const [error, setError] = useState("");

// //   const handleChange = (e) =>
// //     setForm({ ...form, [e.target.name]: e.target.value });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     try {
// //       const res = await axios.post("http://127.0.0.1:8000/api/users/login/", {
// //         email: form.email,
// //         password: form.password,
// //       });

// //       // Check if the response contains the token
// //       if (res.data.token) {
// //         // Save token to localStorage
// //         localStorage.setItem("token", res.data.token);
        
// //         alert("Login successful!");
// //         navigate("/eco-tracker");  // Redirect to EcoProgressTracker page
// //       } else {
// //         setError("Login failed! Token not received.");
// //       }
// //     } catch (err) {
// //       // Handle error from backend
// //       setError(err.response?.data?.error || "Invalid credentials");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-green-50 flex items-center justify-center px-4 transition-all duration-500">
// //       <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl grid grid-cols-1 md:grid-cols-2 overflow-hidden animate-fade-in">
// //         {/* Left: Form */}
// //         <div className="p-10">
// //           <div className="text-center mb-6">
// //             <img
// //               src="images/evolution.png"
// //               alt="Logo"
// //               className="mx-auto w-24 hover:scale-110 transition-transform duration-300"
// //             />
// //             <h4 className="text-2xl text-green-900 font-semibold mt-4">
// //               We are The GreenTrack Team
// //             </h4>
// //           </div>

// //           <p className="text-gray-600 mb-4 text-center">
// //             Please login to your account
// //           </p>

// //           <form className="space-y-4" onSubmit={handleSubmit}>
// //             <input
// //               type="email"
// //               name="email"
// //               value={form.email}
// //               onChange={handleChange}
// //               placeholder="Email address"
// //               className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
// //               required
// //             />
// //             <input
// //               type="password"
// //               name="password"
// //               value={form.password}
// //               onChange={handleChange}
// //               placeholder="Password"
// //               className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
// //               required
// //             />

// //             {error && <p className="text-red-500 text-sm">{error}</p>}

// //             <button
// //               type="submit"
// //               className="w-full bg-green-700 hover:bg-green-800 transition-all duration-200 text-white py-2 rounded font-semibold shadow hover:shadow-lg"
// //             >
// //               Sign in
// //             </button>

// //             <div className="text-right">
// //               <a
// //                 href="#"
// //                 className="text-sm text-green-600 hover:underline hover:text-green-800 transition"
// //               >
// //                 Forgot password?
// //               </a>
// //             </div>
// //           </form>

// //           <div className="text-center mt-6">
// //             <p className="text-green-600 text-sm">
// //               Don't have an account?{" "}
// //               <Link
// //                 to="/signup"
// //                 className="text-green-700 hover:underline hover:text-green-900 font-medium transition"
// //               >
// //                 Sign up
// //               </Link>
// //             </p>
// //           </div>
// //         </div>

// //         {/* Right: Info */}
// //         <div className="bg-gradient-to-br from-green-700 to-green-900 text-center text-white p-10 flex items-center transition-all duration-500">
// //           <div className="animate-slide-in">
// //             <h4 className="text-2xl font-semibold mb-4">
// //               We are more than just a company
// //             </h4>
// //             <p className="text-sm leading-relaxed">
// //               We make sustainability simple and impactful. Our platform empowers
// //               individuals and businesses to track their carbon footprint, gain
// //               AI-driven insights, and make climate-conscious decisions
// //               effortlessly.
// //             </p>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Login;
// import { Link, useNavigate } from "react-router-dom";
// import React, { useState } from "react";
// import axios from "axios";

// function Login() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // --- KEY CHANGE #1: The API Endpoint ---
//       // We now call the standard SimpleJWT endpoint for getting a token.
//       const res = await axios.post("http://127.0.0.1:8000/api/token/", {
//         // --- KEY CHANGE #2: The Data Payload ---
//         // SimpleJWT's default serializer expects 'username' and 'password'.
//         // We are using the user's email as their username for login.
//         username: form.email,
//         password: form.password,
//       });

//       // --- KEY CHANGE #3: Handling the Response ---
//       // SimpleJWT returns 'access' and 'refresh' tokens. We check for 'access'.
//       if (res.data.access) {
//         // --- KEY CHANGE #4: Saving the Correct Tokens ---
//         // We save both tokens. Crucially, we save the access token with the key 'accessToken',
//         // because this is what our EcoProgressTracker component is looking for.
//         localStorage.setItem("accessToken", res.data.access);
//         localStorage.setItem("refreshToken", res.data.refresh);
        
//         // The rest of the logic remains the same.
//         alert("Login successful!");
//         navigate("/eco-tracker");  // Redirect to EcoProgressTracker page
//       } else {
//         // This is a fallback, but usually a failed request will be caught by the catch block.
//         setError("Login failed! Token not received.");
//       }
//     } catch (err) {
//       // --- KEY CHANGE #5: Better Error Handling ---
//       // SimpleJWT often returns error messages in a 'detail' key.
//       setError(err.response?.data?.detail || "Invalid credentials. Please try again.");
//     }
//   };

//   return (
//     // --- NO CHANGES TO THE JSX BELOW THIS LINE ---
//     <div className="min-h-screen bg-green-50 flex items-center justify-center px-4 transition-all duration-500">
//       <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl grid grid-cols-1 md:grid-cols-2 overflow-hidden animate-fade-in">
//         {/* Left: Form */}
//         <div className="p-10">
//           <div className="text-center mb-6">
//             <img
//               src="images/evolution.png"
//               alt="Logo"
//               className="mx-auto w-24 hover:scale-110 transition-transform duration-300"
//             />
//             <h4 className="text-2xl text-green-900 font-semibold mt-4">
//               We are The GreenTrack Team
//             </h4>
//           </div>

//           <p className="text-gray-600 mb-4 text-center">
//             Please login to your account
//           </p>

//           <form className="space-y-4" onSubmit={handleSubmit}>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Email address"
//               className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
//               required
//             />
//             <input
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Password"
//               className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
//               required
//             />

//             {error && <p className="text-red-500 text-sm">{error}</p>}

//             <button
//               type="submit"
//               className="w-full bg-green-700 hover:bg-green-800 transition-all duration-200 text-white py-2 rounded font-semibold shadow hover:shadow-lg"
//             >
//               Sign in
//             </button>

//             <div className="text-right">
//               <a
//                 href="#"
//                 className="text-sm text-green-600 hover:underline hover:text-green-800 transition"
//               >
//                 Forgot password?
//               </a>
//             </div>
//           </form>

//           <div className="text-center mt-6">
//             <p className="text-green-600 text-sm">
//               Don't have an account?{" "}
//               <Link
//                 to="/signup"
//                 className="text-green-700 hover:underline hover:text-green-900 font-medium transition"
//               >
//                 Sign up
//               </Link>
//             </p>
//           </div>
//         </div>

//         {/* Right: Info */}
//         <div className="bg-gradient-to-br from-green-700 to-green-900 text-center text-white p-10 flex items-center transition-all duration-500">
//           <div className="animate-slide-in">
//             <h4 className="text-2xl font-semibold mb-4">
//               We are more than just a company
//             </h4>
//             <p className="text-sm leading-relaxed">
//               We make sustainability simple and impactful. Our platform empowers
//               individuals and businesses to track their carbon footprint, gain
//               AI-driven insights, and make climate-conscious decisions
//               effortlessly.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // This endpoint is correct for our simple backend
      const res = await axios.post("http://127.0.0.1:8000/api/users/login/", {
        email: form.email,
        password: form.password,
      });

      // --- KEY CHANGE #1: Check for 'res.data.token' instead of 'res.data.access' ---
      if (res.data.token) {
        // --- KEY CHANGE #2: Save the token with the key 'token' ---
        // This is what our EcoProgressTracker's apiClient is looking for.
        localStorage.setItem("token", res.data.token);
        
        alert("Login successful!");
        navigate("/eco-tracker");
      } else {
        setError("Login failed! Token not received.");
      }
    } catch (err) {
      // This error handling is correct for our simple backend
      setError(err.response?.data?.error || "Invalid credentials");
    }
  };

  return (
    // --- NO CHANGES TO YOUR DESIGN/JSX BELOW THIS LINE ---
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4 transition-all duration-500">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl grid grid-cols-1 md:grid-cols-2 overflow-hidden animate-fade-in">
        {/* Left: Form */}
        <div className="p-10">
          <div className="text-center mb-6">
            <img
              src="images/evolution.png"
              alt="Logo"
              className="mx-auto w-24 hover:scale-110 transition-transform duration-300"
            />
            <h4 className="text-2xl text-green-900 font-semibold mt-4">
              We are The GreenTrack Team
            </h4>
          </div>

          <p className="text-gray-600 mb-4 text-center">
            Please login to your account
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
              required
            />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border border-gray-300 rounded px-4 py-2 text-green-700 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 transition-all duration-200 text-white py-2 rounded font-semibold shadow hover:shadow-lg"
            >
              Sign in
            </button>

            <div className="text-right">
              <a
                href="#"
                className="text-sm text-green-600 hover:underline hover:text-green-800 transition"
              >
                Forgot password?
              </a>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-green-600 text-sm">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-green-700 hover:underline hover:text-green-900 font-medium transition"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Right: Info */}
        <div className="bg-gradient-to-br from-green-700 to-green-900 text-center text-white p-10 flex items-center transition-all duration-500">
          <div className="animate-slide-in">
            <h4 className="text-2xl font-semibold mb-4">
              We are more than just a company
            </h4>
            <p className="text-sm leading-relaxed">
              We make sustainability simple and impactful. Our platform empowers
              individuals and businesses to track their carbon footprint, gain
              AI-driven insights, and make climate-conscious decisions
              effortlessly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;