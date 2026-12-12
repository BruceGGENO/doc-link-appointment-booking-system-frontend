import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-teal-600">
          DocLink
        </h1>

        <p className="mt-3 text-slate-600">
          Appointment Booking System
        </p>

        <p className="mt-5 text-green-600 font-medium">
          Tailwind CSS is working!
        </p>
      </div>
    </div>
  );
}

export default App;

