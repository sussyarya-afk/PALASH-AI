import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TryPalashButton } from './TryPalashButton';

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#mission', label: 'About' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#features', label: 'Features' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#9CAF98]/20 bg-[#14281D]/88 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center">
          <img
            src="/images/palash-logo.png"
            alt="PALASH AI"
            className="h-11 w-auto object-contain drop-shadow-[0_2px_8px_rgba(247,243,232,0.45)] transition-transform duration-200 hover:scale-105"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#F7F3E8]/85 transition-colors hover:text-[#F7F3E8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <TryPalashButton size="sm" />
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#F7F3E8] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#9CAF98]/20 bg-[#14281D]/95 px-5 py-5 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#F7F3E8]"
              >
                {link.label}
              </a>
            ))}
            <TryPalashButton size="sm" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
