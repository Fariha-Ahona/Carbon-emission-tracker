import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "🌱 Hello, I am Smart Emission Insight.\nYou can ask me anything about carbon emissions, climate change, and sustainability. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;
    const userMessage = { sender: "user", text: input };
    const botMessage = {
      sender: "bot",
      text: `You asked about: "${input}". (This is where I would provide insightful environmental knowledge!)`,
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  const handleNewChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "🌱 Hello, I am Smart Emission Insight.\nNew chat started! How can I assist you today?",
      },
    ]);
    setInput("");
  };

  const quickQuestions = [
    "What are the major sources of carbon emissions?",
    "How can I reduce my carbon footprint?",
    "What is net zero and why is it important?",
  ];

  return (
    <div className="min-h-screen bg-green-50 text-gray-800 flex flex-col">
      {/* Navbar */}
      <header className="w-full bg-white border-b border-green-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-2">
          {/* Logo Icon */}
          <img
            src="https://img.icons8.com/ios-filled/24/000000/forest.png"
            alt="logo"
          />
          {/* Logo Text */}
          <div className="text-2xl font-bold text-green-700">GreenTrack</div>
        </div>
        <nav className="space-x-6 text-sm sm:text-base">
          <Link
            to="/"
            className="text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-green-800 after:transition-all after:duration-300"
          >
            Home
          </Link>
          <Link
            to="/calculator"
            className="text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-green-800 after:transition-all after:duration-300"
          >
            Calculator
          </Link>
          <button
            onClick={() => alert("You have logged out.")}
            className="text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-green-800 after:transition-all after:duration-300"
          >
            Logout
          </button>
        </nav>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-green-200 flex flex-col px-5 py-6 shadow-md">
          <h2 className="text-xl font-bold text-green-700 mb-6">
            🌿 Smart Chat
          </h2>

          <Button
            className="bg-green-600 text-white hover:bg-green-700 mb-3 w-full justify-start"
            onClick={handleNewChat}
          >
            ➕ New Chat
          </Button>

          <Button
            className="bg-green-100 text-green-800 hover:bg-green-200 mb-3 w-full justify-start"
            onClick={() => setShowSearchInput(!showSearchInput)}
          >
            🔍 Search Chats
          </Button>

          {showSearchInput && (
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics..."
              className="mb-4 p-2 border border-green-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          )}

          <Button className="bg-green-100 text-green-800 hover:bg-green-200 mb-3 w-full justify-start">
            📁 Library
          </Button>

          <div className="text-xs text-green-500 uppercase font-semibold mt-6 tracking-wider">
            Recent Topics
          </div>
          <div className="mt-2 text-sm space-y-2 overflow-y-auto">
            <p className="hover:underline cursor-pointer text-green-800">
              🌍 Sustainability Q&A
            </p>
            <p className="hover:underline cursor-pointer text-green-800">
              📊 Carbon Stats
            </p>
            <p className="hover:underline cursor-pointer text-green-800">
              🔬 Climate Science
            </p>
          </div>

          <div className="mt-auto pt-6 text-xs text-green-400 border-t border-green-100">
            Smart Emission • v1.0
          </div>
        </aside>

        {/* Chat Section */}
        <main className="flex-1 flex flex-col p-6">
          <div className="flex-1 overflow-y-auto mb-4">
            <Card className="w-full max-w-3xl mx-auto border border-green-200 shadow-sm bg-white">
              <CardContent className="p-6">
                <h1 className="text-2xl font-bold text-green-800 mb-4">
                  💬 Smart Emission Insight
                </h1>
                <p className="text-green-700 mb-6 text-base leading-relaxed">
                  Ask anything about the environment, carbon emissions, or
                  sustainability.
                </p>

                <div className="space-y-3 mb-6">
                  {quickQuestions.map((q, index) => (
                    <Button
                      key={index}
                      className="bg-green-100 hover:bg-green-200 text-green-800 w-full text-sm sm:text-base text-left"
                      onClick={() => {
                        setInput(q);
                        handleSend();
                      }}
                    >
                      {q}
                    </Button>
                  ))}
                </div>

                <div className="bg-green-50 rounded-md p-4 mb-4 h-72 sm:h-80 overflow-y-auto border border-green-200">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`mb-3 ${
                        msg.sender === "bot" ? "text-left" : "text-right"
                      }`}
                    >
                      <p className="bg-white border border-green-100 p-3 rounded-lg shadow-sm inline-block text-sm sm:text-base max-w-[80%]">
                        {msg.text}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Input */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-4 py-2 rounded-md border border-green-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <Button
                onClick={handleSend}
                className="bg-green-600 hover:bg-green-700 text-white text-sm px-6 py-2 rounded-md"
              >
                Send
              </Button>
            </div>
          </div>

          <p className="text-center mt-6 text-green-400 text-xs sm:text-sm">
            Built for 🌏 Green Track • Powered by React
          </p>
        </main>
      </div>
    </div>
  );
};

export default ChatBot;
