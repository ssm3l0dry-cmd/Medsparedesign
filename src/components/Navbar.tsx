import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutHovered, setIsAboutHovered] = useState(false);
  const location = useLocation();

  const handleBookNowClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    {
      name: 'About',
      href: '/#about',
      dropdown: [
        { name: 'Meet the Team', href: '/team' },
        { name: 'Blog', href: '/#blog' }
      ]
    },
    { name: 'Services', href: '/services' },
    { name: 'Reviews', href: '/reviews' },
  ];

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm h-14 flex flex-col justify-center">
      <div className="w-full pl-6 md:pl-12 flex items-center justify-between h-full">
        <Link to="/" className="text-3xl font-serif tracking-widest text-spa-900 flex-shrink-0">
          LUMINA<span className="text-sm align-top ml-1">MD</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12 lg:space-x-20 h-full">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative h-full flex items-center"
              onMouseEnter={() => link.dropdown && setIsAboutHovered(true)}
              onMouseLeave={() => link.dropdown && setIsAboutHovered(false)}
            >
              <Link
                to={link.href}
                className="text-sm tracking-[0.2em] uppercase transition-colors text-gray-600 hover:text-spa-900 flex items-center"
              >
                {link.name}
                {link.dropdown && <ChevronDown className="ml-1 w-4 h-4" />}
              </Link>

              {/* Dropdown */}
              {link.dropdown && (
                <AnimatePresence>
                  {isAboutHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-14 left-0 bg-white shadow-lg border-t border-gray-100 py-4 min-w-[220px]"
                    >
                      {link.dropdown.map(dropItem => (
                        <Link
                          key={dropItem.name}
                          to={dropItem.href}
                          className="block px-6 py-3 text-sm tracking-[0.15em] uppercase text-gray-600 hover:text-spa-900 hover:bg-gray-50 transition-colors"
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex h-full">
          <Link
            to="/#appointment"
            onClick={handleBookNowClick}
            className="h-full flex items-center px-8 lg:px-12 text-sm tracking-[0.15em] uppercase bg-spa-900 text-white hover:bg-spa-700 transition-colors"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-spa-900 pr-6"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden absolute top-14 left-0 right-0 shadow-lg"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col space-y-2">
                  <Link
                    to={link.href}
                    className="text-sm tracking-[0.15em] uppercase text-gray-600 hover:text-spa-900"
                    onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="pl-4 flex flex-col space-y-3 mt-2 border-l border-gray-200">
                      {link.dropdown.map(dropItem => (
                        <Link
                          key={dropItem.name}
                          to={dropItem.href}
                          className="text-xs tracking-[0.15em] uppercase text-gray-500 hover:text-spa-900"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/#appointment"
                className="px-6 py-4 mt-4 text-sm tracking-[0.15em] uppercase bg-spa-900 text-white text-center hover:bg-spa-700"
                onClick={handleBookNowClick}
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
