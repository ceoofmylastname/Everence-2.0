
import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3">
            <img 
              alt="Everence Wealth" 
              className="w-12 h-12" 
              src="https://everencewealth-beta.vercel.app/logo-icon.png" 
            />
            <span className="text-xl font-bold tracking-tight text-[#1A4D3E]">EVERENCE WEALTH</span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            <a href="#about" className="text-sm font-medium text-gray-500 hover:text-[#1A4D3E] transition-colors">About Us</a>
            <a href="#services" className="text-sm font-medium text-gray-500 hover:text-[#1A4D3E] transition-colors">Services</a>
            <a href="#resources" className="text-sm font-medium text-gray-500 hover:text-[#1A4D3E] transition-colors">Resources</a>
            <div className="group relative">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-[#1A4D3E] transition-colors">
                Contact <ChevronDown size={14} />
              </button>
            </div>
            <a 
              href="#login" 
              className="px-5 py-2 text-sm font-medium text-[#1A4D3E] border border-gray-200 rounded-full hover:bg-gray-50 transition-all"
            >
              My Account
            </a>
          </div>

          <button className="lg:hidden p-2 text-[#1A4D3E]">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
