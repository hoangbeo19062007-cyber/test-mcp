'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { EverflowLogo } from '../ui/EverflowLogo';

const navLinks = [
  { name: 'Trang chủ', href: '#home' },
  { name: 'Về chúng tôi', href: '#about' },
  { name: 'Dịch vụ', href: '#services' },
  { name: 'Dự án', href: '#portfolio' },
  { name: 'Khách hàng', href: '#partners' },
  { name: 'Liên hệ', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftLinks = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Về chúng tôi', href: '#about' },
    { name: 'Dịch vụ', href: '#services' },
  ];

  const rightLinks = [
    { name: 'Dự án tiêu biểu', href: '#portfolio' },
    { name: 'Khách hàng', href: '#partners' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'shadow-lg py-2' : 'bg-transparent py-6'
      )}
      style={{ backgroundColor: isScrolled ? '#33D1E1' : 'transparent' }}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Left Links */}
          <nav className="flex-1">
            <ul className="flex items-center justify-end gap-10">
              {leftLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white text-sm font-bold hover:text-cyan-200 transition-colors uppercase tracking-wider"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Center Logo */}
          <div className="px-12">
            <Link href="/" className="flex items-center justify-center group">
              <EverflowLogo className="h-16 md:h-20 w-auto group-hover:scale-110 transition-transform duration-500 text-white" />
            </Link>
          </div>

          {/* Right Links */}
          <nav className="flex-1">
            <ul className="flex items-center justify-start gap-10">
              {rightLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white text-sm font-bold hover:text-cyan-200 transition-colors uppercase tracking-wider"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex items-center justify-between">
          <Link href="/">
            <EverflowLogo className="h-10 w-auto" />
          </Link>
          <button
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-blue-600 z-50 flex flex-col items-center justify-center p-8">
          <button 
            className="absolute top-8 right-8 text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-10 h-10" />
          </button>
          <div className="mb-12">
            <EverflowLogo className="h-16 w-auto" />
          </div>
          <ul className="flex flex-col items-center gap-8 text-center">
            {[...leftLinks, ...rightLinks].map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-white text-2xl font-black hover:text-cyan-200 transition-colors uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
