
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, MoveUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    document.documentElement.classList.add('dark');
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Accreditation', path: '/accreditation' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-in-out ${
        scrolled 
          ? 'py-3 bg-white/95 dark:bg-brand-navy/95 backdrop-blur-xl border-b border-gray-100 dark:border-white/5 shadow-soft' 
          : 'py-5 lg:py-8 bg-transparent'
      }`}
    >
      <div className="container-fluid px-4 lg:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="bg-brand-green text-white p-2 rounded-sm shadow-xl shadow-brand-green/20"
          >
            <span className="font-display font-black text-xl lg:text-2xl tracking-tighter leading-none uppercase">MAG</span>
          </motion.div>
          <div className="overflow-hidden">
            <div className="flex flex-col">
              <p className="font-display font-bold text-sm lg:text-base dark:text-white text-brand-navy leading-none tracking-tight">
                MAG STEEL GROUP
              </p>
              <p className="font-display font-medium text-[12px] lg:text-sm text-brand-green leading-none tracking-tight mt-0.5 opacity-90" dir="rtl">
                ماج ستيل جروب
              </p>
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center space-x-8 xl:space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:text-brand-green relative group ${
                pathname === link.path ? 'text-brand-green' : 'dark:text-gray-400 text-gray-700'
              }`}
            >
              <span className="relative z-10">{link.name}</span>
              <motion.span 
                initial={false}
                animate={{ width: pathname === link.path ? '100%' : '0%' }}
                className="absolute -bottom-2 left-0 h-[1.5px] bg-brand-green transition-all"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-3 lg:space-x-6">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-brand-green/10 transition-colors dark:text-gray-400 text-gray-700"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <Link 
            href="/contact" 
            className="hidden sm:flex items-center space-x-2 bg-brand-green text-white px-5 lg:px-8 py-2.5 lg:py-3.5 rounded-sm font-display font-bold text-xs lg:text-sm tracking-widest hover:bg-brand-green-light transition-all shadow-xl shadow-brand-green/10 group"
          >
            <span>START PROJECT</span>
            <MoveUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>

          <button 
            className="lg:hidden p-2 dark:text-white text-brand-navy"
            onClick={() => setIsOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[120] bg-brand-navy flex flex-col p-6 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center space-x-3">
                <span className="font-display font-black text-3xl tracking-tighter text-brand-green">MAG</span>
                <span className="text-white text-base font-medium" dir="rtl">ماج ستيل</span>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={32} className="text-white" /></button>
            </div>
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-display font-bold text-white hover:text-brand-green transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto border-t border-white/5 pt-10">
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black mb-4 italic">Get in touch</p>
              <p className="text-xl font-display font-bold text-white mb-2 underline decoration-brand-green underline-offset-4">info@magtrading.com</p>
              <p className="text-xl font-display font-bold text-white">+974 4444 0000</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
