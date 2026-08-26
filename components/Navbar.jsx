'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Compass className="h-8 w-8 text-emerald-500" />
            <span className="font-bold text-xl tracking-wide">TRAVEL UNBOUNDED</span>
          </Link>

          <div className="hidden md:flex space-x-8 items-center font-medium">
            <Link href="/" className="hover:text-emerald-400 transition">Home</Link>
            <Link href="/about" className="hover:text-emerald-400 transition">About Us</Link>
            <Link href="/contact" className="hover:text-emerald-400 transition">Contact & Booking</Link>
            <Link
              href="/contact"
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md transition"
            >
              Plan Your Trip
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800 px-4 pt-2 pb-4 space-y-2">
          <Link href="/" onClick={() => setIsOpen(false)} className="block py-2 hover:text-emerald-400">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="block py-2 hover:text-emerald-400">About Us</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="block py-2 hover:text-emerald-400">Contact & Booking</Link>
        </div>
      )}
    </nav>
  );
}