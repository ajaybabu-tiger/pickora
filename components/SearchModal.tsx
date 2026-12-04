'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, Sparkles, Tag, BookOpen } from 'lucide-react';
import { Product } from '@/data/types';
import { CATEGORIES } from '@/data/categories';
import { GUIDES } from '@/data/guides';
import { formatINR } from '@/lib/utils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';

      let cancelled = false;
      setLoading(true);
      fetch(`/api/products?t=${Date.now()}`, { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : { products: [] }))
        .then((data) => {
          if (!cancelled && Array.isArray(data.products)) {
            setProducts(data.products);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (!cancelled) setLoading(false);
        });

      return () => {
        cancelled = true;
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchedProducts = trimmed
    ? products
        .filter((p) => {
          const name = (p.name || '').toLowerCase();
          const tagline = (p.tagline || '').toLowerCase();
          const category = (p.category || '').toLowerCase();
          const description = (p.description || '').toLowerCase();
          const store = (p.store || '').toLowerCase();
          const tags = Array.isArray(p.tags) ? p.tags : [];
          return (
            name.includes(trimmed) ||
            tagline.includes(trimmed) ||
            category.includes(trimmed) ||
            description.includes(trimmed) ||
            store.includes(trimmed) ||
            tags.some((t) => String(t).toLowerCase().includes(trimmed))
          );
        })
        .slice(0, 8)
    : [];

  const matchedCategories = trimmed
    ? CATEGORIES.filter(c => c.name.toLowerCase().includes(trimmed) || c.tagline.toLowerCase().includes(trimmed)).slice(0, 3)
    : [];

  const matchedGuides = trimmed
    ? GUIDES.filter(g => g.title.toLowerCase().includes(trimmed) || g.subtitle.toLowerCase().includes(trimmed)).slice(0, 3)
    : [];

  const handleSelect = (url: string) => {
    onClose();
    router.push(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-brand-plum/50 backdrop-blur-sm animate-fade-in">
      <div 
        className="w-full max-w-2xl bg-white rounded-3xl shadow-modal border border-brand-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 md:px-6 py-4 border-b border-brand-border bg-brand-canvas/40">
          <Search className="w-5 h-5 text-brand-purple mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SHREORA products, categories, or guides (e.g. 'gadgets', 'tulip', 'under 999')..."
            className="w-full bg-transparent text-brand-plum placeholder:text-brand-muted/60 text-base md:text-lg focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 rounded-full text-brand-muted hover:text-brand-plum hover:bg-brand-lavender/50 transition-colors mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-brand-lavender/60 text-brand-plum hover:bg-brand-lavender transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 md:p-6 space-y-6">
          {!trimmed && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" /> Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {['Home & Living', 'Fashion & Accessories', 'Under ₹999', 'Gadgets & Technology', 'Lifestyle', 'Beauty & Personal Care', 'Everyday Essentials'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="text-sm px-3.5 py-1.5 rounded-full bg-brand-canvas border border-brand-border text-brand-plum hover:border-brand-purple hover:bg-brand-lavender/40 hover:text-brand-purple transition-all"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matched Products */}
          {matchedProducts.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 mb-3 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-brand-emerald" /> Products ({matchedProducts.length})
              </p>
              <div className="space-y-2">
                {matchedProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelect(`/finds/${product.slug}`)}
                    className="group flex items-center justify-between p-3 rounded-xl hover:bg-brand-offwhite border border-transparent hover:border-brand-border cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover bg-brand-softgrey"
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-brand-charcoal group-hover:text-brand-emerald transition-colors line-clamp-1">
                          {product.name}
                        </h4>
                        <p className="text-xs text-brand-charcoal/60">
                          {product.category} • <span className="font-semibold text-brand-charcoal">{formatINR(product.price)}</span> on {product.store}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-charcoal/30 group-hover:text-brand-emerald group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Categories */}
          {matchedCategories.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 mb-3">Categories</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedCategories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => handleSelect(`/categories/${cat.slug}`)}
                    className="flex items-center p-3 rounded-xl bg-brand-offwhite hover:bg-brand-sage/40 border border-brand-border cursor-pointer transition-colors"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-brand-charcoal">{cat.name}</h4>
                      <p className="text-xs text-brand-charcoal/60 line-clamp-1">{cat.tagline}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Guides */}
          {matchedGuides.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 mb-3 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-brand-emerald" /> Guides & Articles
              </p>
              <div className="space-y-2">
                {matchedGuides.map((guide) => (
                  <div
                    key={guide.id}
                    onClick={() => handleSelect(`/guides/${guide.slug}`)}
                    className="p-3 rounded-xl hover:bg-brand-offwhite border border-transparent hover:border-brand-border cursor-pointer transition-colors"
                  >
                    <h4 className="text-sm font-semibold text-brand-charcoal hover:text-brand-emerald">{guide.title}</h4>
                    <p className="text-xs text-brand-charcoal/60">{guide.readTime} • {guide.category}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {trimmed && loading && matchedProducts.length === 0 && (
            <p className="text-xs text-brand-charcoal/50 py-2">Searching live catalog...</p>
          )}

          {trimmed && !loading && matchedProducts.length === 0 && matchedCategories.length === 0 && matchedGuides.length === 0 && (
            <div className="text-center py-8">
              <p className="text-base font-semibold text-brand-plum">No discoveries found for &quot;{query}&quot;</p>
              <p className="text-sm text-brand-muted mt-1">Try exploring categories or searching with broader terms like &quot;earrings&quot;, &quot;fashion&quot;, or &quot;home&quot;.</p>
              <Link
                href="/finds"
                onClick={onClose}
                className="inline-block mt-4 text-xs font-semibold px-4 py-2 rounded-full bg-brand-purple text-white hover:bg-brand-purpleHover transition-colors"
              >
                Browse All Finds
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

