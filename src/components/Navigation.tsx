import { Smile, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Smile className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold text-white">SMILE CLINIC</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-300 hover:text-blue-400 transition-colors">
              Home
            </Link>
            <Link to="/services" className="text-slate-300 hover:text-blue-400 transition-colors">
              Services
            </Link>
            <Link to="/about" className="text-slate-300 hover:text-blue-400 transition-colors">
              About
            </Link>
            <Link to="/appointments" className="bg-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-600 transition-colors">
              Book Appointment
            </Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <div className="px-4 py-4 space-y-3">
            <Link to="/" className="block text-slate-300 hover:text-blue-400 py-2" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/services" className="block text-slate-300 hover:text-blue-400 py-2" onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link to="/about" className="block text-slate-300 hover:text-blue-400 py-2" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link to="/appointments" className="block bg-blue-500 text-white px-6 py-2 rounded-full font-semibold" onClick={() => setIsOpen(false)}>
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
