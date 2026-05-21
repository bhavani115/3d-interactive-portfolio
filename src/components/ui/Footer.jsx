import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-white/10 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Side: Copyright branding */}
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Sania Sultana. All rights reserved.
        </p>

        {/* Right Side: Simple styled design credits */}
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <span className="hover:text-white transition-colors cursor-pointer">UI Portfolio Track</span>
          <span className="text-gray-700">|</span>
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent font-medium">
            Built with React & Tailwind
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;