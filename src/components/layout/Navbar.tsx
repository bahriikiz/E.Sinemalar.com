"use client";

import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Ana Sayfa', href: '/' },
  { name: 'Filmler', href: '/filmler' },
  { name: 'Diziler', href: '/diziler' },
  { name: 'Ne İzlesem?', href: '/ne-izlesem' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navSurface =
    isScrolled || !isHome
      ? 'bg-netflix-dark/95 backdrop-blur-sm shadow-md'
      : 'bg-gradient-to-b from-black/90 via-black/55 to-transparent';

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${navSurface}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-netflix-red font-bold text-2xl tracking-wider">
              E-SİNEMA
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm transition-colors hover:text-gray-300 ${pathname === link.href ? 'text-white font-medium' : 'text-gray-200'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Mobile menu button */}
            <button
              className="md:hidden text-white hover:text-gray-300 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-netflix-dark absolute top-16 left-0 w-full shadow-lg border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === link.href ? 'text-white bg-gray-900' : 'text-gray-300 hover:text-white hover:bg-gray-800'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}