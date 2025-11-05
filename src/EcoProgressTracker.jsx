import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

// API client to automatically add the auth token to every request
// At the top of EcoProgressTracker.jsx

const apiClient = axios.create({
  baseURL: "http://localhost:8000/api",
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // Correctly reads "token"
  if (token) {
    config.headers.Authorization = `Token ${token}`; // Correctly uses the "Token" scheme
  }
  return config;
});

const EcoProgressTracker = () => {
  const navigate = useNavigate();

  // State for data from the backend
  const [tasks, setTasks] = useState([]); // All available tasks from admin
  const [dailyLogs, setDailyLogs] = useState([]); // Tasks checked by the user today
  const [stats, setStats] = useState(null); // Achievements and other stats
  const [profile, setProfile] = useState({ username: "User.username", email: "User.email" }); // Placeholder profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiClient.get("/profile/");
        setProfile({
          username: response.data.username,
          email: response.data.email,
        });
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };
    fetchProfile();
  }, []);
  // Local UI state
  const [view, setView] = useState("checklist"); // 'dashboard' or 'checklist'
  const [trackedTime, setTrackedTime] = useState("");
  const [finishedTime, setFinishedTime] = useState("");

  // Fetch all necessary data when the component loads
  useEffect(() => {
    const fetchTrackerData = async () => {
      try {
        const [tasksRes, logsRes, statsRes] = await Promise.all([
          apiClient.get("/ecotasks/"),
          apiClient.get("/dailylogs/"),
          apiClient.get("/tracker-stats/"),
        ]);
        setTasks(tasksRes.data);
        setDailyLogs(logsRes.data);
        setStats(statsRes.data);
      } catch (error) {
        console.error("Failed to load tracker data:", error);
        // If unauthorized, redirect to login
        if (error.response && error.response.status === 401) {
          navigate("/login");
        }
      }
    };
    fetchTrackerData();
  }, [navigate]);

  // Calculate today's CO2 saved based on the logs from the backend
  const totalCO2 = dailyLogs.reduce(
    (acc, log) => acc + parseFloat(log.task.co2_saved),
    0
  );

  // Function to check/uncheck a task by talking to the backend
  const toggleTask = async (taskToToggle) => {
    const existingLog = dailyLogs.find(log => log.task.id === taskToToggle.id);
    try {
      if (existingLog) {
        await apiClient.delete(`/dailylogs/${existingLog.id}/`);
        setDailyLogs(prev => prev.filter(log => log.id !== existingLog.id));
      } else {
        const response = await apiClient.post('/dailylogs/', { task_id: taskToToggle.id });
        setDailyLogs(prev => [...prev, response.data]);
      }
      // After any change, re-fetch stats to check for new achievements
      const statsRes = await apiClient.get("/tracker-stats/");
      setStats(statsRes.data);
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-green-50 text-gray-800 font-sans">
      <header className="w-full bg-white border-b border-green-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-2">
          <img src="https://img.icons8.com/ios-filled/24/000000/forest.png" alt="logo" />
          <div className="text-2xl font-bold text-green-700">GreenTrack</div>
        </div>
        <nav className="space-x-6 text-sm sm:text-base">
          <Link to="/" className="text-green-800 hover:text-green-600 ...">Home</Link>
          <Link to="/calculator" className="text-green-800 hover:text-green-600 ...">Calculator</Link>
          <button onClick={handleLogout} className="text-green-800 hover:text-green-600 ...">Logout</button>
        </nav>
      </header>

      <div className="flex">
        <aside className="w-72 min-h-screen bg-gradient-to-b from-green-100 to-green-200 p-6 shadow-lg">
          <div className="text-center mb-6">
            <img src="images/profile.jpeg" alt="Profile" className="rounded-full mx-auto w-24 h-24 border-4 border-white shadow-md" />
            <h2 className="font-bold text-xl mt-3 text-green-800">{profile.username}</h2>
            <p className="text-sm text-gray-600">{profile.email}</p>
          </div>
          <nav className="space-y-3">
            <div className={`cursor-pointer px-4 py-2 rounded-lg ... ${view === "dashboard" ? "bg-green-500 text-white font-semibold" : "..."}`} onClick={() => setView("dashboard")}>Dashboard</div>
            <div className={`cursor-pointer px-4 py-2 rounded-lg ... ${view === "checklist" ? "bg-green-500 text-white font-semibold" : "..."}`} onClick={() => setView("checklist")}>Check List</div>
            <div className="cursor-pointer px-4 py-2 rounded-lg ...">Achievements</div>
            <div className="cursor-pointer px-4 py-2 rounded-lg ...">Settings</div>
          </nav>
        </aside>

        <main className="flex-1 p-6 space-y-6">
          {view === "dashboard" ? (
            <DashboardView
              trackedTime={trackedTime} setTrackedTime={setTrackedTime}
              finishedTime={finishedTime} setFinishedTime={setFinishedTime}
              totalCO2={totalCO2} stats={stats} dailyLogs={dailyLogs}
            />
          ) : (
            <ChecklistView
              tasks={tasks} dailyLogs={dailyLogs} toggleTask={toggleTask}
              totalCO2={totalCO2} stats={stats}
            />
          )}
        </main>
      </div>
    </div>
  );
};

// --- Sub-components now display dynamic data from props ---

const DashboardView = ({ trackedTime, setTrackedTime, finishedTime, setFinishedTime, totalCO2, stats, dailyLogs }) => {
  const target = 10; // Static daily goal
  const todayKey = new Date().toLocaleDateString();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-green-700 font-semibold text-lg mb-2">Tracked Time</h3>
        <input type="time" value={trackedTime} onChange={(e) => setTrackedTime(e.target.value)} className="border border-green-300 rounded px-3 py-1 w-full" />
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-green-700 font-semibold text-lg mb-2">Finished Time</h3>
        <input type="time" value={finishedTime} onChange={(e) => setFinishedTime(e.target.value)} className="border border-green-300 rounded px-3 py-1 w-full" />
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-green-700 font-semibold text-lg mb-2">Monthly achievements</h3>
        <p className="text-sm text-gray-500">🏆 {stats?.total_achievements || 0} badges earned</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-green-700 font-semibold text-lg mb-2">Plantation Program</h3>
        <p className="text-sm text-gray-500">🌱 Dhaka, 10 August 2025</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-green-700 font-semibold text-lg mb-2">Weekly Progress</h3>
        <progress className="w-full" value={totalCO2} max={target}></progress>
        <p className="text-xs mt-1">{((totalCO2 / target) * 100).toFixed(0)}% this week</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-green-700 font-semibold text-lg mb-2">More Achievements</h3>
        <p className="text-sm text-gray-500">{stats?.latest_achievement ? `${stats.latest_achievement.icon} ${stats.latest_achievement.name} unlocked` : "No new badges yet!"}</p>
      </div>
      <div className="bg-green-100 p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-bold mb-2 text-green-800">Daily Progress</h3>
        <p className="text-sm text-gray-500 mb-2">{todayKey}</p>
        {dailyLogs.map((log) => (
          <div key={log.id} className="text-sm text-green-700 mb-1">
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} 🟢 {log.task.name}
          </div>
        ))}
      </div>
    </div>
  );
};

const ChecklistView = ({ tasks, dailyLogs, toggleTask, totalCO2, stats }) => {
  const target = 10;
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold">Eco Progress Tracker</h2>
          <p className="mt-1 text-sm">{stats?.total_achievements || 0} achievements</p>
          <div className="mt-3 bg-green-300 h-2 rounded-full"><div className="bg-white h-2 rounded-full" style={{ width: "73%" }}></div></div>
          <p className="text-xs mt-1">73% complete</p>
        </div>
        <div className="bg-green-200 text-green-900 p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold">Today's estimated</h2>
          <p className="text-3xl font-bold mt-2">{totalCO2.toFixed(2)} kg CO₂</p>
          <p className="text-sm mt-1">Next milestone at {target} kg</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-bold mb-4">Tasks for today</h3>
          <div className="space-y-4">
            {tasks.map((task) => (
              <label key={task.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow cursor-pointer hover:bg-green-50">
                <span>{task.name}</span>
                <input type="checkbox" checked={dailyLogs.some(log => log.task.id === task.id)} onChange={() => toggleTask(task)} className="h-5 w-5 text-green-600" />
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Statistics</h3>
          <div className="bg-white p-6 rounded-xl shadow space-y-4">
            <p className="text-lg font-semibold">Today's estimated:</p>
            <p className="text-2xl text-green-600 font-bold">{totalCO2.toFixed(2)} kg CO₂</p>
            <p className="text-sm text-gray-500">Target: {target} kg</p>
            <div className="w-full bg-gray-200 h-3 rounded-full"><div className="bg-green-500 h-3 rounded-full" style={{ width: `${(totalCO2 / target) * 100}%` }}></div></div>
            <p className="text-sm">{totalCO2 >= target ? "🎉 Goal achieved for today!" : `You need ${(target - totalCO2).toFixed(2)} kg more to reach your goal`}</p>
          </div>
        </div>
      </div>
      <div className="bg-green-100 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold mb-4">Daily Progress</h3>
        <ul className="space-y-2">
          {dailyLogs.length > 0 ? (
            dailyLogs.map((log) => (
              <li key={log.id} className="flex items-center space-x-3 text-green-800">
                <span className="text-sm font-semibold">{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                <span className="text-green-600 text-sm">🟢</span>
                <span className="text-sm">{log.task.name}</span>
              </li>
            ))
          ) : (
            <p className="text-sm text-gray-500">No tasks tracked today.</p>
          )}
        </ul>
      </div>
    </>
  );
};

export default EcoProgressTracker;