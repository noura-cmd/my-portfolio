import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 0;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 md:px-8 py-2 flex flex-col items-center justify-center md:flex-row md:justify-between h-auto md:h-20">
        <a href="#hero" className="text-b-100 text-2xl md:text-3xl lg:text-4xl font-sans font-bold hover:text-b-100 transition-colors duration-300">
          Noura
        </a>

        {/* Navigation Links using Flexbox */}
        <div className="flex space-x-3 text-2xl text-b-50 font-semibold sm:space-x-6">
          <a href="#hero" className="text-text-light font-serif text-xl lg:text-2xl hover:text-gray-300 transition-colors duration-300">Home</a>
          <a href="#projects" className="text-text-light font-serif text-xl lg:text-2xl hover:text-gray-300 transition-colors duration-300">Projects</a>
          <a href="#skills" className="text-text-light font-serif text-xl lg:text-2xl hover:text-gray-300 transition-colors duration-300">Skills</a>
          <a href="#contact" className="text-text-light font-serif text-xl lg:text-2xl hover:text-gray-300 transition-colors duration-300">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;