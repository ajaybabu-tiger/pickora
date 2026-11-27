'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bookmark, Scale, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { useSavedFinds, useCompareList } from '@/lib/store';
import { SearchModal } from './SearchModal';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { savedIds } = useSavedFinds();
  const { compareIds } = useCompareList();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Discover', href: '/finds' },
    { label: 'Categories', href: '/categories' },
    { label: 'Under ₹999', href: '/collections/under-999' },
    { label: 'Trending', href: '/finds?filter=trending' },
    { label: 'Guides', href: '/guides' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-brand-white/95 backdrop-blur-md shadow-subtle border-b border-brand-border py-3'
            : 'bg-brand-offwhite/90 backdrop-blur-sm border-b border-brand-border/60 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Identity */}
            <div className="flex items-center gap-8">
              <Link href="/" className="group flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-charcoal text-brand-white flex items-center justify-center font-display font-extrabold text-sm tracking-tight group-hover:bg-brand-emerald transition-colors shadow-subtle">
                  PK
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-extrabold text-lg tracking-tight text-brand-charcoal leading-none">
                    PICKORA<span className="text-brand-emerald">.</span>
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-brand-charcoal/50 mt-0.5">
                    Shop smarter, not harder
                  </span>
                </div>
              </Link>

              {/* Desktop Nav Links */}
              <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                        isActive
                          ? 'text-brand-emerald bg-brand-sage/60 font-semibold'
                          : 'text-brand-charcoal/80 hover:text-brand-charcoal hover:bg-brand-softgrey/60'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Global Search Button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-brand-charcoal/70 bg-brand-softgrey/70 hover:bg-brand-softgrey rounded-full border border-brand-border transition-colors group"
                aria-label="Open search dialog"
              >
                <Search className="w-3.5 h-3.5 text-brand-charcoal/60 group-hover:text-brand-emerald transition-colors" />
                <span className="hidden sm:inline">Search Pickora...</span>
                <kbd className="hidden lg:inline text-[10px] font-sans px-1.5 py-0.5 rounded bg-brand-white border border-brand-border text-brand-charcoal/50">
                  ⌘K
                </kbd>
              </button>

              {/* Saved Finds (Wishlist) */}
              <Link
                href="/saved"
                className="relative p-2 rounded-full text-brand-charcoal/80 hover:text-brand-charcoal hover:bg-brand-softgrey transition-colors"
                aria-label="View Saved Finds"
              >
                <Bookmark className="w-5 h-5" />
                {savedIds.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold rounded-full bg-brand-emerald text-brand-white flex items-center justify-center">
                    {savedIds.length}
                  </span>
                )}
              </Link>

              {/* Compare Tray */}
              <Link
                href="/compare"
                className="relative p-2 rounded-full text-brand-charcoal/80 hover:text-brand-charcoal hover:bg-brand-softgrey transition-colors"
                aria-label="Compare Products"
              >
                <Scale className="w-5 h-5" />
                {compareIds.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold rounded-full bg-brand-charcoal text-brand-white flex items-center justify-center">
                    {compareIds.length}
                  </span>
                )}
              </Link>

              {/* Admin Portal Shortcut */}
              <Link
                href="/admin"
                className="hidden lg:flex items-center text-xs font-medium px-3 py-1.5 rounded-full border border-brand-border text-brand-charcoal/70 hover:text-brand-charcoal hover:border-brand-charcoal transition-colors"
              >
                Admin
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-brand-charcoal hover:bg-brand-softgrey transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-white border-b border-brand-border px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-lg">
            <div className="grid grid-cols-2 gap-2 pt-1 pb-3 border-b border-brand-border">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg text-center ${
                    pathname === link.href
                      ? 'bg-brand-sage text-brand-charcoal font-semibold'
                      : 'bg-brand-offwhite text-brand-charcoal/80'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                href="/saved"
                className="flex items-center gap-2 text-sm font-medium text-brand-charcoal"
              >
                <Bookmark className="w-4 h-4 text-brand-emerald" />
                <span>Saved Finds ({savedIds.length})</span>
              </Link>

              <Link
                href="/compare"
                className="flex items-center gap-2 text-sm font-medium text-brand-charcoal"
              >
                <Scale className="w-4 h-4 text-brand-emerald" />
                <span>Compare ({compareIds.length}/3)</span>
              </Link>
            </div>

            <div className="pt-2 border-t border-brand-border flex items-center justify-between text-xs text-brand-charcoal/60">
              <Link href="/about" className="hover:text-brand-emerald">About Pickora</Link>
              <Link href="/editorial-policy" className="hover:text-brand-emerald">Editorial Policy</Link>
              <Link href="/admin" className="font-semibold text-brand-emerald">Admin Portal</Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
