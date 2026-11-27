'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Sparkles,
  Database,
  Eye,
  EyeOff,
  Star,
  TrendingUp,
  FileText,
  Layers,
  Copy,
  Search,
  LogOut,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Package,
  CheckCircle2,
  FileEdit,
  AlertTriangle,
} from 'lucide-react';
import { Product, GuideArticle, Collection, Category, StoreName } from '@/data/types';
import { formatINR, formatDate, slugify } from '@/lib/utils';
import { AdminProductModal } from '@/components/AdminProductModal';

async function loadSupabaseClient() {
  const mod = await import('@/lib/supabaseClient');
  return mod.getSupabaseClient();
}

interface AdminDashboardClientProps {
  categories: Category[];
  guides: GuideArticle[];
  collections: Collection[];
  isSupabaseConnected?: boolean;
}

const PAGE_SIZE = 10;

const STORE_OPTIONS: StoreName[] = [
  'Amazon India',
  'Flipkart',
  'Myntra',
  'Tata CLiQ',
  'Official Store',
  'Other',
];

export function AdminDashboardClient({
  categories,
  guides,
  collections,
  isSupabaseConnected = false,
}: AdminDashboardClientProps) {
  const router = useRouter();

  // Auth state
  const [authChecking, setAuthChecking] = useState(true);
  const [accessToken, setAccessToken] = useState<string>('');
  const [adminEmail, setAdminEmail] = useState<string>('');

  // Tabs
  const [activeTab, setActiveTab] = useState<'products' | 'guides' | 'collections'>('products');

  // Products & query state
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [productSearch, setProductSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [storeFilter, setStoreFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price-asc' | 'price-desc' | 'updated'>('newest');
  const [currentPage, setCurrentPage] = useState(1);

  // Modal & confirmation state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const loadProducts = useCallback(async (token: string) => {
    setLoadingProducts(true);
    setFetchError(null);
    try {
      const res = await fetch('/api/admin/products', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      });
      const json = await res.json();
      if (res.status === 401) {
        router.replace('/admin/login');
        return;
      }
      if (!res.ok) {
        setFetchError(json.error || 'Failed to load products from Supabase.');
        setProducts([]);
        return;
      }
      setProducts(Array.isArray(json.products) ? json.products : []);
    } catch (err) {
      setFetchError(err instanceof Error ? err.message : 'Unable to reach admin API.');
    } finally {
      setLoadingProducts(false);
    }
  }, [router]);

  // Verify passkey or Supabase Auth session on mount and subscribe to session changes
  useEffect(() => {
    let mounted = true;
    let unsubscribe: (() => void) | undefined;

    const verifySession = async () => {
      try {
        // 1. Check local passkey session first
        const storedPasskey = typeof window !== 'undefined'
          ? (localStorage.getItem('pickora_admin_token') || sessionStorage.getItem('pickora_admin_token'))
          : null;

        const validPasskeys = ['usefulfinds2026', 'pickora2026'];
        if (storedPasskey && (validPasskeys.includes(storedPasskey) || storedPasskey.length >= 6)) {
          if (!mounted) return;
          const email = localStorage.getItem('pickora_admin_email') || 'admin@pickora.in';
          setAccessToken(storedPasskey);
          setAdminEmail(email);
          setAuthChecking(false);
          loadProducts(storedPasskey);
          return;
        }

        // 2. Check Supabase Auth session
        const supabase = await loadSupabaseClient();
        if (!mounted) return;
        if (!supabase) {
          router.replace('/admin/login');
          return;
        }

        const [{ data: sessionData }, { data: userData, error: userError }] = await Promise.all([
          supabase.auth.getSession(),
          supabase.auth.getUser(),
        ]);

        const session = sessionData?.session;
        const user = userData?.user;

        if (!mounted) return;
        if (userError || !user || !session?.access_token) {
          router.replace('/admin/login');
          return;
        }

        setAccessToken(session.access_token);
        setAdminEmail(user.email || 'Admin');
        setAuthChecking(false);
        loadProducts(session.access_token);

        const { data: authListener } = supabase.auth.onAuthStateChange((event, nextSession) => {
          if (!mounted) return;
          if (event === 'SIGNED_OUT' || !nextSession?.access_token) {
            const pKey = localStorage.getItem('pickora_admin_token');
            if (!pKey) {
              setAccessToken('');
              router.replace('/admin/login');
            }
          } else {
            setAccessToken(nextSession.access_token);
            setAdminEmail(nextSession.user?.email || 'Admin');
          }
        });
        unsubscribe = () => authListener.subscription.unsubscribe();
      } catch {
        if (mounted) router.replace('/admin/login');
      }
    };

    verifySession();

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, [router, loadProducts]);

  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pickora_admin_token');
      localStorage.removeItem('pickora_admin_email');
      sessionStorage.removeItem('pickora_admin_token');
    }
    const supabase = await loadSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    router.replace('/admin/login');
  };

  // Helper to obtain the freshest access token before mutations
  const getFreshToken = async (): Promise<string | null> => {
    const storedPasskey = typeof window !== 'undefined'
      ? (localStorage.getItem('pickora_admin_token') || sessionStorage.getItem('pickora_admin_token'))
      : null;
    if (storedPasskey) return storedPasskey;

    const supabase = await loadSupabaseClient();
    if (!supabase) return accessToken || null;
    const { data } = await supabase.auth.getSession();
    const token = data?.session?.access_token || accessToken;
    if (!token) {
      router.replace('/admin/login');
      return null;
    }
    return token;
  };

  // Toggle Publish
  const handleTogglePublish = async (product: Product) => {
    const token = await getFreshToken();
    if (!token) return;

    const updated: Product = {
      ...product,
      published: !product.published,
      updatedAt: new Date().toISOString(),
    };

    setBusyId(product.id);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...updated, isNew: false }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast(json.error || 'Failed to update publish status.', 'error');
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === product.id ? json.data : p)));
      showToast(`Product ${updated.published ? 'published' : 'unpublished'}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Network error.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  // Toggle Featured
  const handleToggleFeatured = async (product: Product) => {
    const token = await getFreshToken();
    if (!token) return;

    const updated: Product = {
      ...product,
      featured: !product.featured,
      updatedAt: new Date().toISOString(),
    };

    setBusyId(product.id);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...updated, isNew: false }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast(json.error || 'Failed to update featured status.', 'error');
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === product.id ? json.data : p)));
      showToast(updated.featured ? 'Marked as Featured' : 'Removed from Featured');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Network error.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  // Duplicate Product (creates a draft copy in Supabase)
  const handleDuplicateProduct = async (product: Product) => {
    const token = await getFreshToken();
    if (!token) return;

    const now = new Date().toISOString();
    const copy: Product = {
      ...product,
      id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${product.name} (Copy)`,
      slug: `${slugify(product.slug || product.name)}-copy`,
      published: false,
      lastVerifiedDate: now.split('T')[0],
      createdAt: now,
      updatedAt: now,
    };

    setBusyId(product.id);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...copy, isNew: true }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast(json.error || 'Failed to duplicate product.', 'error');
        return;
      }
      setProducts((prev) => [json.data, ...prev]);
      showToast(`Duplicated "${product.name}" as Draft`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Network error.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  // Confirm Delete
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const token = await getFreshToken();
    if (!token) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast(json.error || 'Failed to delete product.', 'error');
        setDeleting(false);
        return;
      }

      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      showToast(`Deleted "${deleteTarget.name}"`);
      setDeleteTarget(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Network error.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const openEditModal = (product: Product) => {
    setEditingProduct({ ...product });
    setIsNewProduct(false);
    setModalOpen(true);
  };

  const openCreateModal = () => {
    const now = new Date().toISOString();
    const defaultCategory = categories[0];
    const empty: Product = {
      id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      slug: '',
      name: '',
      tagline: '',
      category: defaultCategory?.name || 'Tech & Gadgets',
      categorySlug: defaultCategory?.slug || 'tech-gadgets',
      price: 0,
      originalPrice: undefined,
      lastVerifiedDate: now.split('T')[0],
      store: 'Amazon India',
      affiliateUrl: '',
      rating: undefined,
      ratingCount: undefined,
      featured: false,
      trending: false,
      under999: false,
      editorsPick: false,
      newArrival: true,
      images: [],
      thumbnail: '',
      description: '',
      editorialReview: '',
      specs: {},
      pros: [],
      cons: [],
      bestFor: [],
      tags: [],
      published: false,
      createdAt: now,
      updatedAt: now,
    };
    setEditingProduct(empty);
    setIsNewProduct(true);
    setModalOpen(true);
  };

  // Statistics
  const stats = useMemo(() => {
    const total = products.length;
    const published = products.filter((p) => p.published).length;
    const drafts = total - published;
    const featured = products.filter((p) => p.featured).length;
    const trending = products.filter((p) => p.trending).length;
    return { total, published, drafts, featured, trending };
  }, [products]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products
      .filter((p) => {
        if (statusFilter === 'published' && !p.published) return false;
        if (statusFilter === 'draft' && p.published) return false;
        if (categoryFilter !== 'all' && p.categorySlug !== categoryFilter) return false;
        if (storeFilter !== 'all' && p.store !== storeFilter) return false;
        if (q) {
          const hit =
            p.name.toLowerCase().includes(q) ||
            p.slug.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.store.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q));
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        if (sortBy === 'updated') return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [products, productSearch, statusFilter, categoryFilter, storeFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [productSearch, statusFilter, categoryFilter, storeFilter, sortBy]);

  if (authChecking) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="flex items-center gap-2 text-sm text-brand-charcoal/70 font-medium">
          <Loader2 className="w-5 h-5 animate-spin text-brand-emerald" />
          <span>Verifying admin session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed top-20 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-modal flex items-center gap-2 ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white'
              : 'bg-brand-charcoal text-brand-white'
          }`}
        >
          <Sparkles className="w-4 h-4 text-brand-emerald shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-border pb-6 gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
              Operations Control
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                isSupabaseConnected
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              <Database className="w-3 h-3" />
              {isSupabaseConnected ? 'Supabase Live' : 'Supabase Disconnected'}
            </span>
            {adminEmail && (
              <span className="text-[11px] text-brand-charcoal/60 font-medium">
                Signed in as {adminEmail}
              </span>
            )}
          </div>
          <h1 className="font-display font-extrabold text-3xl text-brand-charcoal mt-1">
            PICKORA Admin
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-emerald text-brand-white font-bold text-xs hover:bg-brand-emeraldDark transition-colors shadow-subtle"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-brand-white border border-brand-border text-brand-charcoal hover:bg-brand-softgrey transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Products', value: stats.total, icon: Package, tone: 'text-brand-charcoal' },
          { label: 'Published', value: stats.published, icon: CheckCircle2, tone: 'text-brand-emerald' },
          { label: 'Drafts', value: stats.drafts, icon: FileEdit, tone: 'text-amber-600' },
          { label: 'Featured', value: stats.featured, icon: Star, tone: 'text-amber-500' },
          { label: 'Trending', value: stats.trending, icon: TrendingUp, tone: 'text-brand-emerald' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-brand-white rounded-2xl border border-brand-border p-4 shadow-subtle">
              <div className="flex items-center justify-between text-xs text-brand-charcoal/60 font-semibold">
                <span>{card.label}</span>
                <Icon className={`w-4 h-4 ${card.tone}`} />
              </div>
              <p className="font-display font-extrabold text-2xl text-brand-charcoal mt-2">
                {loadingProducts ? '—' : card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-brand-border overflow-x-auto">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === 'products'
              ? 'border-brand-emerald text-brand-emerald'
              : 'border-transparent text-brand-charcoal/60 hover:text-brand-charcoal'
          }`}
        >
          <Layers className="w-4 h-4" />
          Products ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('guides')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === 'guides'
              ? 'border-brand-emerald text-brand-emerald'
              : 'border-transparent text-brand-charcoal/60 hover:text-brand-charcoal'
          }`}
        >
          <FileText className="w-4 h-4" />
          Guides ({guides.length})
        </button>

        <button
          onClick={() => setActiveTab('collections')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === 'collections'
              ? 'border-brand-emerald text-brand-emerald'
              : 'border-transparent text-brand-charcoal/60 hover:text-brand-charcoal'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Collections ({collections.length})
        </button>
      </div>

      {/* TAB 1: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-5">
          {fetchError && (
            <div role="alert" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-center justify-between gap-3">
              <span>{fetchError}</span>
              <button
                onClick={() => loadProducts(accessToken)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold shrink-0"
              >
                Retry
              </button>
            </div>
          )}

          {/* Search, Filter, Sort Bar */}
          <div className="bg-brand-white p-4 rounded-2xl border border-brand-border shadow-subtle space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative lg:col-span-2">
                <Search className="w-4 h-4 text-brand-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, slug, tag, or store..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-brand-offwhite border border-brand-border text-xs focus:outline-none focus:ring-1 focus:ring-brand-emerald"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-brand-offwhite border border-brand-border text-xs font-medium outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                value={storeFilter}
                onChange={(e) => setStoreFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-brand-offwhite border border-brand-border text-xs font-medium outline-none"
              >
                <option value="all">All Stores</option>
                {STORE_OPTIONS.map((store) => (
                  <option key={store} value={store}>
                    {store}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-xl bg-brand-offwhite border border-brand-border text-xs font-medium outline-none"
              >
                <option value="newest">Date: Newest First</option>
                <option value="oldest">Date: Oldest First</option>
                <option value="updated">Recently Updated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-brand-border/60 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-brand-charcoal/60">Status:</span>
                {(['all', 'published', 'draft'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1 rounded-lg capitalize font-semibold transition-colors ${
                      statusFilter === s
                        ? 'bg-brand-charcoal text-brand-white'
                        : 'bg-brand-offwhite text-brand-charcoal/70 hover:bg-brand-softgrey'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <span className="text-[11px] text-brand-charcoal/60">
                Showing {filteredProducts.length} of {products.length} products
              </span>
            </div>
          </div>

          {/* Loading / Empty / Table */}
          {loadingProducts ? (
            <div className="bg-brand-white rounded-3xl border border-brand-border p-12 text-center space-y-2">
              <Loader2 className="w-6 h-6 animate-spin text-brand-emerald mx-auto" />
              <p className="text-xs text-brand-charcoal/60 font-medium">Loading products from Supabase...</p>
            </div>
          ) : paginatedProducts.length === 0 ? (
            <div className="bg-brand-white rounded-3xl border border-brand-border p-12 text-center space-y-3">
              <Package className="w-8 h-8 text-brand-charcoal/30 mx-auto" />
              <h3 className="font-display font-bold text-lg text-brand-charcoal">
                {products.length === 0 ? 'No products in Supabase yet' : 'No matching products'}
              </h3>
              <p className="text-xs text-brand-charcoal/60 max-w-md mx-auto">
                {products.length === 0
                  ? 'Click "Add Product" to create your first discovery in your public.products table.'
                  : 'Try clearing your search or category/store filters.'}
              </p>
              {products.length === 0 && (
                <button
                  onClick={openCreateModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-emerald text-brand-white font-bold text-xs"
                >
                  <Plus className="w-4 h-4" /> Add First Product
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block bg-brand-white rounded-3xl border border-brand-border shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-brand-border bg-brand-offwhite/50 text-brand-charcoal/70 font-semibold">
                        <th className="p-4">Product</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Store</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Flags</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {paginatedProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-brand-offwhite/40 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={product.thumbnail}
                                alt={product.name}
                                className="w-11 h-11 object-cover rounded-lg bg-brand-softgrey shrink-0"
                              />
                              <div>
                                {product.published ? (
                                  <Link
                                    href={`/finds/${product.slug}`}
                                    target="_blank"
                                    className="font-bold text-brand-charcoal hover:text-brand-emerald line-clamp-1"
                                  >
                                    {product.name}
                                  </Link>
                                ) : (
                                  <span className="font-bold text-brand-charcoal line-clamp-1">
                                    {product.name}
                                  </span>
                                )}
                                <span className="text-[10px] text-brand-charcoal/50 block">
                                  Updated {formatDate(product.updatedAt || product.createdAt)}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="p-4 font-medium text-brand-charcoal/80">{product.category}</td>

                          <td className="p-4 font-bold text-brand-charcoal">{formatINR(product.price)}</td>

                          <td className="p-4 text-brand-charcoal/80">{product.store}</td>

                          <td className="p-4">
                            <button
                              onClick={() => handleTogglePublish(product)}
                              disabled={busyId === product.id}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors disabled:opacity-50 ${
                                product.published
                                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {product.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                              {product.published ? 'Published' : 'Draft'}
                            </button>
                          </td>

                          <td className="p-4">
                            <div className="flex flex-wrap items-center gap-1">
                              <button
                                onClick={() => handleToggleFeatured(product)}
                                disabled={busyId === product.id}
                                title="Toggle Featured"
                                className={`p-1 rounded-md transition-colors ${
                                  product.featured ? 'text-amber-500 bg-amber-50' : 'text-gray-300 hover:text-gray-500'
                                }`}
                              >
                                <Star className={`w-3.5 h-3.5 ${product.featured ? 'fill-current' : ''}`} />
                              </button>
                              {product.trending && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                                  Trending
                                </span>
                              )}
                              {product.under999 && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-brand-sage text-brand-charcoal">
                                  &lt;₹999
                                </span>
                              )}
                              {product.newArrival && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700">
                                  New
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => openEditModal(product)}
                                className="p-1.5 rounded-lg text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-softgrey transition-colors"
                                title="Edit"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDuplicateProduct(product)}
                                disabled={busyId === product.id}
                                className="p-1.5 rounded-lg text-brand-charcoal/70 hover:text-brand-emerald hover:bg-brand-softgrey transition-colors disabled:opacity-50"
                                title="Duplicate as Draft"
                              >
                                <Copy className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteTarget(product)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {paginatedProducts.map((product) => (
                  <div key={product.id} className="bg-brand-white rounded-2xl border border-brand-border p-4 space-y-3 shadow-subtle">
                    <div className="flex items-start gap-3">
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="w-14 h-14 object-cover rounded-xl bg-brand-softgrey shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-brand-charcoal line-clamp-1">{product.name}</p>
                        <p className="text-xs text-brand-charcoal/60">{product.category} • {product.store}</p>
                        <p className="font-display font-extrabold text-base text-brand-charcoal mt-1">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-brand-border text-xs">
                      <button
                        onClick={() => handleTogglePublish(product)}
                        disabled={busyId === product.id}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          product.published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {product.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {product.published ? 'Published' : 'Draft'}
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(product)}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-offwhite border border-brand-border font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDuplicateProduct(product)}
                          disabled={busyId === product.id}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-offwhite border border-brand-border font-semibold"
                        >
                          Duplicate
                        </button>
                        <button
                          onClick={() => setDeleteTarget(product)}
                          className="p-1.5 rounded-lg text-rose-500 bg-rose-50"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between bg-brand-white px-4 py-3 rounded-2xl border border-brand-border text-xs">
                  <span className="text-brand-charcoal/60">
                    Page <strong className="text-brand-charcoal">{safePage}</strong> of {totalPages}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={safePage <= 1}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-offwhite border border-brand-border font-semibold disabled:opacity-40"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" /> Prev
                    </button>
                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={safePage >= totalPages}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-offwhite border border-brand-border font-semibold disabled:opacity-40"
                    >
                      Next <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 2: GUIDES */}
      {activeTab === 'guides' && (
        <div className="bg-brand-white rounded-3xl border border-brand-border p-6 shadow-card space-y-4">
          <h3 className="font-display font-bold text-lg text-brand-charcoal">
            Editorial Guides &amp; Articles ({guides.length})
          </h3>
          <div className="divide-y divide-brand-border">
            {guides.map((guide) => (
              <div key={guide.id} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={guide.coverImage} alt={guide.title} className="w-14 h-10 object-cover rounded-lg" />
                  <div>
                    <Link href={`/guides/${guide.slug}`} target="_blank" className="font-bold text-sm text-brand-charcoal hover:text-brand-emerald">
                      {guide.title}
                    </Link>
                    <p className="text-xs text-brand-charcoal/60">
                      {guide.category} • {guide.readTime} • Author: {guide.author.name}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  Live
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: COLLECTIONS */}
      {activeTab === 'collections' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((col) => (
            <div key={col.id} className="bg-brand-white rounded-3xl border border-brand-border p-6 shadow-card space-y-3">
              <span className="text-[10px] uppercase font-bold text-brand-emerald">Curated Collection</span>
              <h3 className="font-display font-bold text-lg text-brand-charcoal">{col.name}</h3>
              <p className="text-xs text-brand-charcoal/70">{col.headline}</p>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed">{col.description}</p>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold">
                <Link href={`/collections/${col.slug}`} className="text-brand-emerald hover:underline flex items-center gap-1">
                  View Collection <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <span className="text-brand-charcoal/50">{col.productIds.length} Curated IDs</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {editingProduct && (
        <AdminProductModal
          open={modalOpen}
          isNew={isNewProduct}
          initialProduct={editingProduct}
          categories={categories}
          accessToken={accessToken}
          onClose={() => setModalOpen(false)}
          onSaved={(saved, wasNew) => {
            if (wasNew) {
              setProducts((prev) => [saved, ...prev]);
              showToast(saved.published ? 'Product published to Supabase' : 'Product saved as draft');
            } else {
              setProducts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
              showToast('Product updated in Supabase');
            }
            setModalOpen(false);
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-brand-white rounded-3xl border border-brand-border p-6 shadow-modal space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-brand-charcoal">
                  Delete Product?
                </h3>
                <p className="text-xs text-brand-charcoal/60">
                  This permanently removes the product from Supabase.
                </p>
              </div>
            </div>

            <p className="text-xs text-brand-charcoal/80 bg-brand-offwhite p-3 rounded-xl border border-brand-border">
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>?
            </p>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-xl bg-brand-softgrey text-brand-charcoal text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
