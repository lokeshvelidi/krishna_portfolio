import React from 'react';
import { useLocation } from 'react-router-dom';
function Footer() {
    const location = useLocation();
  
    const isActive = (path) => location.pathname === path;

  return (
    <footer className="bg-gray-900 text-gray-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 text-left">
        {/* Column 1: About */}
        <div className='w-full'>
          <h3 className="font-bold text-white mb-4 text-base sm:text-lg">About</h3>
          <p className='text-sm sm:text-base lg:text-lg'>Dr. Krishna Yedula is an IT expert and changemaker known for his leadership in public-private partnerships,
             humanitarian work, and environmental sustainability..</p>
        </div>

        {/* Column 2: Services */}
        <div>
          {/* <h3 className="font-bold text-white mb-4">Services</h3>
          <ul>
            <li className="mb-2"><a href="#" className="hover:text-white transition-colors">Web Design</a></li>
            <li className="mb-2"><a href="#" className="hover:text-white transition-colors">Development</a></li>
            <li className="mb-2"><a href="#" className="hover:text-white transition-colors">SEO</a></li>
          </ul> */}
        </div>

        {/* Column 3: Quick Links */}
        <div>
          <h3 className="font-bold text-white mb-4 text-base sm:text-lg">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className={`hover:text-blue-500 transition-colors ${
                isActive('/blog') ? 'text-blue-500 font-bold' : ''
              }`}>Home</a></li>
            <li><a href="/about" className={`hover:text-blue-500 transition-colors ${
                isActive('/blog') ? 'text-blue-500 font-bold' : ''
              }`}>About</a></li>
            <li><a href="Career" className="hover:text-white transition-colors text-sm sm:text-base">Career</a></li>
            <li><a href="Blog" className={`hover:text-blue-500 transition-colors ${
                isActive('/blog') ? 'text-blue-500 font-bold' : ''
              }`}>Blog</a></li>
            <li><a href="Contact" className={`hover:text-blue-500 transition-colors ${
                isActive('/blog') ? 'text-blue-500 font-bold' : ''
              }`}>Contact</a></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h3 className="font-bold text-white mb-4 text-base sm:text-lg">Contact</h3>
          <p className="text-sm sm:text-base">001 Columbus Road, Floor 4, San Francisco CS 9100</p>
          <p className="text-sm sm:text-base">Phone: (222) 890 60 3919</p>
          <p className="text-sm sm:text-base">Mon to Sat: 8.00-18.00</p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-10 text-center text-gray-400 py-4 border-t border-gray-700">
        © 2025 Maxzen 
        <a
          href="https://st.ourhtmldemo.com/template/consult-press/index.html"
          className="hover:text-white transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          
        </a>
      </div>
    </footer>
  );
}

export default Footer;
