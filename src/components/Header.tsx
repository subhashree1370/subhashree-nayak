"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-10">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900">SUBHASHREE NAYAK</h1>
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        <ul className="hidden md:flex space-x-6">
          <li><a href="#about" className="text-gray-600 hover:text-gray-900">ABOUT</a></li>
          <li><a href="#expertise" className="text-gray-600 hover:text-gray-900">EXPERTISE</a></li>
          <li><a href="#projects" className="text-gray-600 hover:text-gray-900">PROJECTS</a></li>
          <li><a href="#contact" className="text-gray-600 hover:text-gray-900">CONTACT</a></li>
        </ul>
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-md">
            <ul className="flex flex-col space-y-2 p-4">
              <li><a href="#about" className="text-gray-600 hover:text-gray-900" onClick={() => setMenuOpen(false)}>ABOUT</a></li>
              <li><a href="#expertise" className="text-gray-600 hover:text-gray-900" onClick={() => setMenuOpen(false)}>EXPERTISE</a></li>
              <li><a href="#projects" className="text-gray-600 hover:text-gray-900" onClick={() => setMenuOpen(false)}>PROJECTS</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-gray-900" onClick={() => setMenuOpen(false)}>CONTACT</a></li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}