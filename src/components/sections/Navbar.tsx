'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Özellikler', href: '#ozellikler' },
    { name: 'Rota Simülatörü', href: '#simulator' },
    { name: 'Arayüz', href: '#arayuz' },
    { name: 'SSS', href: '#sss' },
    { name: 'İletişim', href: '#iletisim' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md shadow-resting border-b border-black/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-ink flex items-center justify-center shadow-resting border border-white/20 relative overflow-hidden group-hover:scale-105 transition-transform duration-200">
              <Image
                src="/assets/favicon.png"
                alt="E-Route Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-bold tracking-tight text-ink flex items-center gap-1">
                E-Route
                <span className="inline-block w-2 h-2 rounded-full bg-brand animate-pulse" />
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-ink-muted -mt-1">
                Şarj & Rota Planlama
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-soft">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-brand transition-colors duration-150 relative py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action / CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#iletisim">
              <Button
                variant="primary"
                size="md"
                leftIcon={<Zap className="w-4 h-4 fill-white" />}
                className="font-semibold shadow-glow"
              >
                Erken Erişim
              </Button>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-ink-soft hover:text-ink focus:outline-none focus:ring-2 focus:ring-brand rounded-md"
              aria-label="Menüyü Aç"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b border-black/10 px-4 pt-2 pb-6 space-y-3"
          >
            <div className="flex flex-col space-y-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-ink hover:bg-brand-soft hover:text-brand-dark flex items-center justify-between"
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4 text-ink-muted" />
                </a>
              ))}
              <div className="pt-3">
                <a href="#iletisim" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="primary"
                    size="lg"
                    leftIcon={<Zap className="w-4 h-4 fill-white" />}
                    className="w-full justify-center shadow-floating font-semibold"
                  >
                    Erken Erişime Katıl
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
