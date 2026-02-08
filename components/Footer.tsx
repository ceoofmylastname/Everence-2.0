
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://everencewealth-beta.vercel.app/logo-icon.png" 
                alt="Everence Wealth" 
                className="w-10 h-10"
              />
              <span className="text-lg font-bold tracking-tight text-[#1A4D3E]">EVERENCE WEALTH</span>
            </div>
            <p className="max-w-xs text-sm text-gray-400 font-light leading-relaxed">
              Protecting and growing assets across generations through disciplined management and fiduciary care.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-[#4A5565] uppercase tracking-widest">Firm</h4>
              <nav className="flex flex-col gap-3">
                <a href="#" className="text-sm text-gray-500 hover:text-[#1A4D3E] transition-colors">About</a>
                <a href="#" className="text-sm text-gray-500 hover:text-[#1A4D3E] transition-colors">Services</a>
                <a href="#" className="text-sm text-gray-500 hover:text-[#1A4D3E] transition-colors">Resources</a>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-[#4A5565] uppercase tracking-widest">Connect</h4>
              <nav className="flex flex-col gap-3">
                <a href="#" className="text-sm text-gray-500 hover:text-[#1A4D3E] transition-colors">Contact</a>
                <a href="#" className="text-sm text-gray-500 hover:text-[#1A4D3E] transition-colors">Client Login</a>
                <a href="#" className="text-sm text-gray-500 hover:text-[#1A4D3E] transition-colors">Workshop Response</a>
              </nav>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium">
          <p>© 2026 Everence Wealth. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#1A4D3E]">Privacy Policy</a>
            <a href="#" className="hover:text-[#1A4D3E]">Terms of Service</a>
            <a href="#" className="hover:text-[#1A4D3E]">Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
