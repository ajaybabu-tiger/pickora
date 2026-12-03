'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Bookmark,
  Scale,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useSavedFinds, useCompareList } from '@/lib/store';
import { CATEGORIES } from '@/data/categories';
import { SearchModal } from './SearchModal';
import { ShreoraLogo } from './ShreoraLogo';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { savedIds } = useSavedFinds();
  const { compareIds } = useCompareList();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
      active
        ? 'text-brand-purple bg-brand-lavender/70 font-semibold'
        : 'text-brand-plum/85 hover:text-brand-purple hover:bg-brand-lavender/40'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b border-brand-border ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-subtle py-2.5'
            : 'bg-white/85 backdrop-blur-sm py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left: SHREORA Brand Logo */}
            <Link
              href="/"
              className="group inline-flex items-center focus:outline-none shrink-0"
              aria-label="SHREORA Home"
            >
              <ShreoraLogo variant="light" size="md" showTagline compactOnMobile />
            </Link>

            {/* Center: Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5" aria-label="Primary Navigation">
              <Link href="/" className={navLinkClass(pathname === '/')}>
                Home
              </Link>
              <Link href="/finds" className={navLinkClass(pathname === '/finds')}>
                Discover
              </Link>

              {/* Categories Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  aria-expanded={categoriesOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 ${navLinkClass(
                    pathname?.startsWith('/categories') || false
                  )}`}
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      categoriesOpen ? 'rotate-180 text-brand-purple' : ''
                    }`}
                  />
                </button>

                {categoriesOpen && (
                  <div className="absolute left-0 top-full pt-2 w-72 z-50 animate-fade-in">
                    <div className="rounded-2xl bg-white border border-brand-border shadow-modal p-2 space-y-1">
                      {CATEGORIES.map((cat, idx) => (
                        <Link
                          key={cat.id}
                          href={`/categories/${cat.slug}`}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-brand-lavender/45 transition-colors group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                idx % 2 === 0 ? 'bg-brand-purple' : 'bg-brand-blush ring-1 ring-brand-softLavender'
                              }`}
                            />
                            <div className="truncate">
                              <p className="text-xs font-semibold text-brand-plum group-hover:text-brand-purple transition-colors truncate">
                                {cat.name}
                              </p>
                              <p className="text-[11px] text-brand-muted truncate">
                                {cat.tagline}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-brand-muted group-hover:text-brand-purple group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                        </Link>
                      ))}

                      <div className="pt-1 mt-1 border-t border-brand-border">
                        <Link
                          href="/categories"
                          className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-brand-canvas hover:bg-brand-lavender/60 text-xs font-semibold text-brand-purple transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Browse All Categories</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/finds?filter=trending"
                className={navLinkClass(false)}
              >
                Trending
              </Link>
              <Link href="/about" className={navLinkClass(pathname === '/about')}>
                About
              </Link>
            </nav>

            {/* Right: Search, Wishlist, Compare & Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-brand-muted bg-brand-canvas hover:bg-brand-lavender/50 rounded-full border border-brand-border transition-colors group"
                aria-label="Open search dialog"
              >
                <Search className="w-3.5 h-3.5 text-brand-purple group-hover:scale-110 transition-transform" />
                <span className="hidden lg:inline text-brand-plum/80">Search finds...</span>
                <kbd className="hidden xl:inline text-[10px] font-sans px-1.5 py-0.5 rounded bg-white border border-brand-border text-brand-muted">
                  ⌘K
                </kbd>
              </button>

              <Link
                href="/saved"
                className="relative p-2 rounded-full text-brand-plum/80 hover:text-brand-purple hover:bg-brand-lavender/45 transition-colors"
                aria-label="View Saved Finds"
                title="Wishlist"
              >
                <Bookmark className="w-5 h-5" />
                {savedIds.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-brand-purple text-white flex items-center justify-center shadow-subtle">
                    {savedIds.length}
                  </span>
                )}
              </Link>

              <Link
                href="/compare"
                className="relative p-2 rounded-full text-brand-plum/80 hover:text-brand-purple hover:bg-brand-lavender/45 transition-colors"
                aria-label="Compare Products"
                title="Compare Products"
              >
                <Scale className="w-5 h-5" />
                {compareIds.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-brand-plum text-white flex items-center justify-center shadow-subtle">
                    {compareIds.length}
                  </span>
                )}
              </Link>

              <Link
                href="/admin"
                className="hidden lg:inline-flex items-center text-xs font-semibold px-3.5 py-2 rounded-full border border-brand-border text-brand-plum/80 hover:text-brand-purple hover:border-brand-softLavender hover:bg-brand-lavender/30 transition-colors"
              >
                Admin
              </Link>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl text-brand-plum hover:bg-brand-lavender/45 transition-colors"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-brand-border px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-modal">
            <div className="flex items-center justify-between pb-3 border-b border-brand-border">
              <ShreoraLogo variant="light" size="sm" showTagline />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                className={`px-3 py-2.5 text-sm font-medium rounded-xl text-center transition-colors ${
                  pathname === '/'
                    ? 'bg-brand-lavender text-brand-plum font-semibold'
                    : 'bg-brand-canvas text-brand-plum/85 hover:bg-brand-lavender/40'
                }`}
              >
                Home
              </Link>
              <Link
                href="/finds"
                className={`px-3 py-2.5 text-sm font-medium rounded-xl text-center transition-colors ${
                  pathname === '/finds'
                    ? 'bg-brand-lavender text-brand-plum font-semibold'
                    : 'bg-brand-canvas text-brand-plum/85 hover:bg-brand-lavender/40'
                }`}
              >
                Discover
              </Link>
              <Link
                href="/finds?filter=trending"
                className="px-3 py-2.5 text-sm font-medium rounded-xl text-center bg-brand-canvas text-brand-plum/85 hover:bg-brand-lavender/40 transition-colors"
              >
                Trending
              </Link>
              <Link
                href="/about"
                className={`px-3 py-2.5 text-sm font-medium rounded-xl text-center transition-colors ${
                  pathname === '/about'
                    ? 'bg-brand-lavender text-brand-plum font-semibold'
                    : 'bg-brand-canvas text-brand-plum/85 hover:bg-brand-lavender/40'
                }`}
              >
                About
              </Link>
            </div>

            {/* Mobile Categories Accordion */}
            <div className="rounded-xl bg-brand-canvas border border-brand-border overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-brand-plum"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-4 h-4 text-brand-purple transition-transform ${
                    mobileCategoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileCategoriesOpen && (
                <div className="px-2 pb-2 grid grid-cols-1 gap-1 border-t border-brand-border/60 pt-1.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/categories/${cat.slug}`}
                      className="px-2.5 py-2 rounded-lg text-xs font-medium text-brand-plum/85 hover:bg-brand-lavender/50 hover:text-brand-purple transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    href="/categories"
                    className="px-2.5 py-2 rounded-lg text-xs font-semibold text-brand-purple bg-white border border-brand-border text-center mt-1"
                  >
                    All Categories
                  </Link>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-brand-border">
              <Link href="/saved" className="flex items-center gap-2 text-xs font-semibold text-brand-plum">
                <Bookmark className="w-4 h-4 text-brand-purple" />
                <span>Saved ({savedIds.length})</span>
              </Link>
              <Link href="/compare" className="flex items-center gap-2 text-xs font-semibold text-brand-plum">
                <Scale className="w-4 h-4 text-brand-purple" />
                <span>Compare ({compareIds.length}/3)</span>
              </Link>
              <Link href="/admin" className="text-xs font-semibold text-brand-purple hover:underline">
                Admin Portal
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
