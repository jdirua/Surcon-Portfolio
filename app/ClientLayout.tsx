'use client';

import { useState } from 'react';
import FloatingIcons from './components/FloatingIcons';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Nav links with background glow on hover
  const navLinks = (
    <>
      <a href="#about" className="py-2 px-4 rounded-md text-white/90 transition-colors nav-link-glow" onClick={() => setIsMenuOpen(false)}>About</a>
      <a href="#services" className="py-2 px-4 rounded-md text-white/90 transition-colors nav-link-glow" onClick={() => setIsMenuOpen(false)}>Services</a>
      <a href="#projects" className="py-2 px-4 rounded-md text-white/90 transition-colors nav-link-glow" onClick={() => setIsMenuOpen(false)}>Projects</a>
      <a href="#contact" className="py-2 px-4 rounded-md text-white/90 transition-colors nav-link-glow" onClick={() => setIsMenuOpen(false)}>Contact</a>
    </>
  );

  return (
    <>
      <FloatingIcons />
      <header className="fixed top-0 left-0 w-full z-50 bg-dark-navy border-b border-white/10">
        <div className="container mx-auto flex justify-between items-center p-4">
          {/* Logo with dark glassmorphism background */}
          <div className="bg-black/20 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/10">
            <a href="#home" className="text-2xl font-bold logo-gradient">Surcon Limited</a>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="flex max-md:hidden items-center space-x-4">
            {navLinks}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden z-30 p-2 -mr-2 text-white/90 hover:text-white"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'} />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-dark-navy/95 backdrop-blur-lg">
          <nav className="flex flex-col items-center justify-center h-full space-y-8 text-xl">
            {navLinks}
          </nav>
        </div>
      )}

      {/* Main content pushed down to avoid overlapping with the fixed header */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-navy border-t border-white/10 mt-12">
        <div className="container mx-auto p-4 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Surcon Limited. All Rights Reserved.</p>
          <p>IPA Registration No.: 1-130038 | IRC Tin Certificate No.: 501755762</p>
        </div>
      </footer>
    </>
  );
}
