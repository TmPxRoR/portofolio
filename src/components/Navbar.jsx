import React, { useState, useEffect } from 'react';
import { content } from '../constants';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-black/80 ${isDarkMode ? 'bg-black' : 'bg-white'} backdrop-blur-md`}>
      <div className="container mx-auto p-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-[var(--color-primary)]">
          {content.nav.logo}
        </div>
        
        <div className="flex items-center space-x-8 w-xl">
          {/* Desktop Menu */}
          <div className="hidden md:flex md:justify-between space-x-6 w-full">
            {content.nav.links.map((link, index) => (
              <a
                key={index}
                href={`#${link.toLowerCase()}`}
                className={`${isDarkMode ? 'text-white' : 'text-black'} hover:text-[var(--color-primary)] transition-colors duration-300 font-semibold`}
              >
                {link}
              </a>
            ))}
          </div>
          
          
        </div>

        <div className='flex gap-5 items-center'>
            <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="hover:cursor-pointer relative w-14 h-7 bg-[var(--color-primary)] rounded-full transition-colors duration-300 focus:outline-none"
        >
          <div
            className={`absolute top-1 w-5 h-5 ${!isDarkMode ? 'bg-white' : 'bg-black'} rounded-full transition-transform duration-300 ${
              isDarkMode ? 'translate-x-1' : 'translate-x-8'
            }`}
          />
        </button>
        {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${isDarkMode ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/10'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className={`md:hidden absolute top-full left-0 right-0 p-6 ${isDarkMode ? 'bg-black' : 'bg-white'} shadow-lg`}>
          <div className="container mx-auto flex flex-col space-y-4">
            {content.nav.links.map((link, index) => (
              <a
                key={index}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`${isDarkMode ? 'text-white' : 'text-black'} hover:text-[var(--color-primary)] transition-colors duration-300 font-semibold py-2`}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
