import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <div className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black text-white shadow-lg' : 'bg-white text-black'
    } flex flex-row h-20 items-center px-4 md:px-8 lg:px-44`}>
      <div className="flex-1">
        <Link to="/" className="">
        <span className='text-lg md:text-xl font-bold'>Krishna <span className='text-blue-600'>Yedula</span></span>
     </Link>
      </div>
      <div className="flex items-center">
        <div className='lg:hidden'>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='focus:outline-none'
            aria-label='Toggle menu'
          >
            <div className='w-6 h-6 flex flex-col justify-center items-center'>
              <span className={`block w-5 h-0.5 bg-current transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
            </div>
          </button>
        </div>
        <div className={`lg:flex lg:flex-row lg:gap-10 lg:static lg:bg-transparent lg:shadow-none lg:p-0 absolute top-full right-0 w-full shadow-lg p-4 transition-all duration-300 ${
          isScrolled ? 'bg-black text-white' : 'bg-white text-black'
        } ${isOpen ? 'block' : 'hidden'} lg:block`}>
          <div className='flex flex-col lg:flex-row lg:gap-10 gap-4 text-sm md:text-lg font-semibold'>
            <a
              href="/"
              onClick={handleLinkClick}
              className={`hover:text-blue-500 transition-colors ${
                isActive('/') ? 'text-blue-500 font-bold' : ''
              }`}
            >
              Home
            </a>
            <a
              href="/about"
              onClick={handleLinkClick}
              className={` hover:text-blue-500 transition-colors ${
                isActive('/about') ? 'text-blue-500 font-bold' : ''
              }`}
            >
              About
            </a>
            <a
              href="/career"
              onClick={handleLinkClick}
              className={`hover:text-blue-500 transition-colors ${
                isActive('/career') ? 'text-blue-500 font-bold' : ''
              }`}
            >
              Career
            </a>
            <a
              href="/blog"
              onClick={handleLinkClick}
              className={`hover:text-blue-500 transition-colors ${
                isActive('/blog') ? 'text-blue-500 font-bold' : ''
              }`}
            >
              Blog
            </a>
            <a
              href="/contact"
              onClick={handleLinkClick}
              className={`hover:text-blue-500 transition-colors ${
                isActive('/contact') ? 'text-blue-500 font-bold' : ''
              }`}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
