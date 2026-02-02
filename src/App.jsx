import { useState } from 'react'


import './App.css'

import Sidebar from "./SideBar.jsx";

export default function App() {
  const actions = [
    "Create an image",
    "Recommend a product",
    "Improve writing",
    "Take a quiz",
    "Write a first draft",
    "Draft a reply",
    "Make a packing list",
    "Break the ice",
  ];

  return (
    <div className=" min-h-screen bg-white">

      {/* Sidebar */}

      <Sidebar />



      {/* Main Content */}
      <main className="ml-72 min-h-screen bg-gray-200 flex flex-col items-center justify-center gap-8 px-6 ">

        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center">
          Hey, I know you need my help?
        </h1>

        {/* Input Box */}
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center justify-between">

          <span className="text-gray-400 text-sm">
            Analyze a problem step by step…
          </span>

          <div className="flex items-center gap-3">
            {/* Left Buttons */}
            <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
              🧠 Reasoning Mode
            </span>
            <button className="bg-gray-100 px-3 py-1 rounded-lg text-lg">
              +
            </button>


            <button className="border border-gray-300 px-3 py-1 rounded-xl text-sm">
              Smart ⌄
            </button>

            {/* Right Icons */}
            <span className="text-lg cursor-pointer"><i className="fa-solid fa-microphone"></i></span>

            <span className="bg-blue-600 text-white w-7 h-7 flex items-center justify-center rounded-full text-sm">
              V 
            </span>
          </div>
        </div>

        <p className="text-xs text-gray-500 text-center">
          <b>VX-1 reasons before responding</b>
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {actions.map((item, index) => (
            <button
              key={index}
              className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm hover:bg-gray-100 transition"
            >
              {item}
            </button>
          ))}
        </div>

      </main>
    </div>
  );
}



