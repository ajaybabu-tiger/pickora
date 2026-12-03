'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Upload,
  Trash2,
  Plus,
  Eye,
  Edit3,
  Loader2,
  Image as ImageIcon,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { Product, Category, StoreName } from '@/data/types';
import { formatINR, formatDate, slugify } from '@/lib/utils';

async function loadSupabaseClient() {
  const mod = await import('@/lib/supabaseClient');
  return mod.getSupabaseClient();
}

const PRODUCT_IMAGES_BUCKET = 'product-images';
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

const STORE_OPTIONS: StoreName[] = [
  'Amazon India',
  'Flipkart',
  'Myntra',
  'Tata CLiQ',
  'Official Store',
  'Other',
];

interface AdminProductModalProps {
  open: boolean;
  isNew: boolean;
  initialProduct: Product;
  categories: Category[];
  accessToken: string;
  onClose: () => void;
  onSaved: (saved: Product, isNew: boolean) => void;
}

interface SpecRow {
  key: string;
  value: string;
}

function toSpecRows(specs: Record<string, string>): SpecRow[] {
  const entries = Object.entries(specs || {});
  return entries.map(([key, value]) => ({ key, value: String(value) }));
}

function fromSpecRows(rows: SpecRow[]): Record<string, string> {
  const result: Record<string, string> = {};
  for (const row of rows) {
    const k = row.key.trim();
    const v = row.value.trim();
    if (k && v) {
      result[k] = v;
    }
  }
  return result;
}

export function AdminProductModal({
  open,
  isNew,
  initialProduct,
  categories,
  accessToken,
  onClose,
  onSaved,
}: AdminProductModalProps) {
  const [form, setForm] = useState<Product>(initialProduct);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [specRows, setSpecRows] = useState<SpecRow[]>(toSpecRows(initialProduct.specs));
  const [tagInput, setTagInput] = useState('');
  const [proInput, setProInput] = useState('');
  const [conInput, setConInput] = useState('');
  const [bestForInput, setBestForInput] = useState('');
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');

  const [saving, setSaving] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadProgressText, setUploadProgressText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setForm(initialProduct);
    setSlugTouched(!isNew);
    setSpecRows(toSpecRows(initialProduct.specs));
    setTagInput('');
    setProInput('');
    setConInput('');
    setBestForInput('');
    setViewMode('edit');
    setError(null);
    setUploadProgressText(null);
  }, [open, initialProduct.id, isNew]);

  if (!open) return null;

  const resolveCategorySlug = (catName: string) => {
    const matched = categories.find((c) => c.name === catName);
    return matched?.slug || slugify(catName) || 'uncategorized';
  };

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: !slugTouched && isNew ? slugify(name) : prev.slug,
    }));
  };

  const handlePriceChange = (raw: string) => {
    const numeric = raw === '' ? 0 : Number(raw);
    setForm((prev) => ({
      ...prev,
      price: numeric,
      under999: raw !== '' && !Number.isNaN(numeric) ? numeric <= 999 : prev.under999,
    }));
  };

  const validateImageFile = (file: File): string | null => {
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      return `Unsupported image format "${file.name}". Use JPG, PNG, WebP, GIF, or AVIF.`;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return `"${file.name}" exceeds 5 MB limit.`;
    }
    return null;
  };

  const uploadSingleImage = async (file: File, folder: 'thumbnails' | 'gallery'): Promise<string> => {
    const validationErr = validateImageFile(file);
    if (validationErr) throw new Error(validationErr);

    const supabase = await loadSupabaseClient();
    if (!supabase) {
      throw new Error('Supabase client is not configured. Check NEXT_PUBLIC_SUPABASE_URL and anon/publishable key.');
    }

    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || !sessionData?.session?.access_token) {
      throw new Error(
        'Your Supabase admin session is missing or expired. Please sign in at /admin/login before uploading images.'
      );
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const baseName = slugify(file.name.replace(/\.[^/.]+$/, '')) || 'image';
    const filePath = `${folder}/${form.id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${baseName}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      if (/bucket not found/i.test(uploadError.message)) {
        throw new Error(
          `Supabase Storage bucket "${PRODUCT_IMAGES_BUCKET}" was not found. Create a public bucket named "${PRODUCT_IMAGES_BUCKET}" in Supabase Storage.`
        );
      }
      if (/row-level security|policy|not authorized|403/i.test(uploadError.message)) {
        throw new Error(
          `Upload blocked by Supabase Storage policy on bucket "${PRODUCT_IMAGES_BUCKET}": ${uploadError.message}. Ensure authenticated users have INSERT and SELECT policies on storage.objects for bucket_id = '${PRODUCT_IMAGES_BUCKET}'.`
        );
      }
      throw new Error(`Storage upload failed: ${uploadError.message}`);
    }

    const { data: publicData } = supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .getPublicUrl(filePath);

    if (!publicData?.publicUrl) {
      throw new Error('Uploaded image did not return a public URL.');
    }

    return publicData.publicUrl;
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError(null);
    setUploadingThumb(true);
    setUploadProgressText(`Uploading thumbnail (${file.name})...`);
    try {
      const publicUrl = await uploadSingleImage(file, 'thumbnails');
      setForm((prev) => ({ ...prev, thumbnail: publicUrl }));
      setUploadProgressText('Thumbnail uploaded successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Thumbnail upload failed.');
      setUploadProgressText(null);
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setError(null);
    setUploadingGallery(true);
    try {
      const uploadedUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        setUploadProgressText(`Uploading gallery image ${i + 1} of ${files.length}...`);
        const url = await uploadSingleImage(files[i], 'gallery');
        uploadedUrls.push(url);
      }
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
      setUploadProgressText(`Uploaded ${uploadedUrls.length} gallery ${uploadedUrls.length === 1 ? 'image' : 'images'}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gallery upload failed.');
      setUploadProgressText(null);
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleReplaceGalleryImage = async (index: number, file: File | undefined) => {
    if (!file) return;
    setError(null);
    setUploadingGallery(true);
    setUploadProgressText(`Replacing image ${index + 1}...`);
    try {
      const publicUrl = await uploadSingleImage(file, 'gallery');
      setForm((prev) => ({
        ...prev,
        images: prev.images.map((url, idx) => (idx === index ? publicUrl : url)),
      }));
      setUploadProgressText('Image replaced.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to replace image.');
      setUploadProgressText(null);
    } finally {
      setUploadingGallery(false);
    }
  };

  const addListItem = (field: 'pros' | 'cons' | 'bestFor' | 'tags', value: string, clear: () => void) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setForm((prev) => {
      if (field === 'tags') {
        const parts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
        const merged = Array.from(new Set([...prev.tags, ...parts]));
        return { ...prev, tags: merged };
      }
      return { ...prev, [field]: [...prev[field], trimmed] };
    });
    clear();
  };

  const removeListItem = (field: 'pros' | 'cons' | 'bestFor' | 'tags', index: number) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const submitProduct = async (publishOverride?: boolean) => {
    if (saving) return;
    if (uploadingThumb || uploadingGallery) {
      return setError('Please wait for image uploads to finish before saving the product.');
    }
    setError(null);

    if (!form.name.trim()) return setError('Product name is required.');
    if (!form.tagline.trim()) return setError('Tagline is required.');
    if (!form.category.trim()) return setError('Category is required.');
    if (!form.price || Number.isNaN(Number(form.price)) || Number(form.price) <= 0) {
      return setError('Selling price must be greater than 0.');
    }
    if (form.originalPrice !== undefined && form.originalPrice < 0) {
      return setError('Original price cannot be negative.');
    }
    if (!form.affiliateUrl.trim()) return setError('Affiliate URL is required.');
    try {
      new URL(form.affiliateUrl.trim());
    } catch {
      return setError('Please enter a valid Affiliate URL including https://.');
    }
    if (!form.thumbnail.trim()) return setError('Primary thumbnail image is required.');
    if (!form.description.trim()) return setError('Description is required.');

    const computedSlug = slugify(form.slug || form.name);
    if (!computedSlug) return setError('Unable to generate a valid slug from the product name.');

    const nextPublished = publishOverride !== undefined ? publishOverride : form.published;

    const payload: Product & { isNew: boolean } = {
      ...form,
      slug: computedSlug,
      categorySlug: resolveCategorySlug(form.category),
      specs: fromSpecRows(specRows),
      published: nextPublished,
      lastVerifiedDate: form.lastVerifiedDate || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString(),
      isNew,
    };

    setSaving(true);
    try {
      const supabase = await loadSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const freshToken = sessionRes?.data?.session?.access_token || accessToken;

      if (!freshToken) {
        setError('Your Supabase admin session has expired. Please sign in again at /admin/login.');
        setSaving(false);
        return;
      }

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${freshToken}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok || !result.success || !result.data) {
        const msgParts = [result.error || `Failed to save product to Supabase (HTTP ${res.status}).`];
        if (result.code) msgParts.push(`[Code: ${result.code}]`);
        setError(msgParts.join(' '));
        setSaving(false);
        return;
      }

      // Reset transient inputs only after Supabase confirms insertion/update
      setTagInput('');
      setProInput('');
      setConInput('');
      setBestForInput('');
      setUploadProgressText(null);
      onSaved(result.data, isNew);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error while saving product.');
    } finally {
      setSaving(false);
    }
  };

  const previewGallery = Array.from(new Set([form.thumbnail, ...form.images].filter(Boolean)));
  const previewSpecs = fromSpecRows(specRows);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-brand-charcoal/65 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-4xl bg-brand-white rounded-3xl shadow-modal border border-brand-border p-5 sm:p-8 my-6 max-h-[92vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-brand-border">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-emerald">
              {isNew ? 'Create Discovery' : `Editing ID: ${form.id}`}
            </span>
            <h3 className="font-display font-bold text-xl text-brand-charcoal">
              {isNew ? 'Add New Product' : form.name || 'Edit Product'}
            </h3>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <div className="inline-flex rounded-xl bg-brand-offwhite border border-brand-border p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('edit')}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'edit' ? 'bg-brand-charcoal text-brand-white' : 'text-brand-charcoal/70 hover:text-brand-charcoal'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Form
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'preview' ? 'bg-brand-emerald text-brand-white' : 'text-brand-charcoal/70 hover:text-brand-charcoal'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-brand-charcoal/60 hover:text-brand-charcoal hover:bg-brand-softgrey"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        {uploadProgressText && !error && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
            {(uploadingThumb || uploadingGallery) && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{uploadProgressText}</span>
          </div>
        )}

        {viewMode === 'preview' ? (
          /* ==========================================
             PRODUCT PREVIEW MODE
          ========================================== */
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border flex items-center justify-between text-xs">
              <span className="font-semibold text-brand-charcoal/70">
                Previewing how this product appears on the public SHREORA website.
              </span>
              <span className={`px-2.5 py-1 rounded-full font-bold ${
                form.published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-700'
              }`}>
                {form.published ? 'Will Publish Live' : 'Draft (Hidden Publicly)'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-brand-offwhite/60 p-5 rounded-3xl border border-brand-border">
              <div className="lg:col-span-6 space-y-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-brand-softgrey border border-brand-border flex items-center justify-center">
                  {form.thumbnail ? (
                    <img src={form.thumbnail} alt={form.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-xs text-brand-charcoal/40 flex flex-col items-center gap-1">
                      <ImageIcon className="w-8 h-8" />
                      <span>No thumbnail selected</span>
                    </div>
                  )}
                </div>

                {previewGallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {previewGallery.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`Preview ${i + 1}`}
                        className="w-16 h-16 rounded-xl object-cover border border-brand-border shrink-0"
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-md bg-brand-sage font-semibold text-brand-charcoal">
                    {form.store}
                  </span>
                  <span className="text-brand-charcoal/60">{form.category}</span>
                  {form.editorsPick && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-charcoal text-brand-white font-bold uppercase text-[10px]">
                      Editor&apos;s Pick
                    </span>
                  )}
                  {(form.under999 || (Number(form.price) > 0 && Number(form.price) <= 999)) && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-emerald text-brand-white font-bold uppercase text-[10px]">
                      Under ₹999
                    </span>
                  )}
                </div>

                <h4 className="font-display font-extrabold text-2xl text-brand-charcoal">
                  {form.name || 'Untitled Product'}
                </h4>
                <p className="text-xs text-brand-charcoal/70">{form.tagline || 'No tagline yet.'}</p>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-display font-extrabold text-2xl text-brand-charcoal">
                    {formatINR(Number(form.price) || 0)}
                  </span>
                  {form.originalPrice && form.originalPrice > form.price && (
                    <span className="text-xs line-through text-brand-charcoal/40">
                      {formatINR(form.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="text-xs text-brand-charcoal/80 space-y-2">
                  <p>{form.description || 'No description yet.'}</p>
                  {form.editorialReview && (
                    <div className="p-3 rounded-xl bg-brand-sage/40 border border-brand-sage font-serif italic text-brand-charcoal">
                      &ldquo;{form.editorialReview}&rdquo;
                    </div>
                  )}
                </div>

                {form.affiliateUrl && (
                  <a
                    href={form.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-emerald text-brand-white font-bold text-xs"
                  >
                    <span>Buy Now on {form.store}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {(form.pros.length > 0 || form.cons.length > 0 || Object.keys(previewSpecs).length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2">
                  <p className="font-bold text-brand-charcoal">Pros ({form.pros.length})</p>
                  <ul className="space-y-1 text-brand-charcoal/75">
                    {form.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2">
                  <p className="font-bold text-brand-charcoal">Cons ({form.cons.length})</p>
                  <ul className="space-y-1 text-brand-charcoal/75">
                    {form.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2">
                  <p className="font-bold text-brand-charcoal">Specifications ({Object.keys(previewSpecs).length})</p>
                  <dl className="space-y-1">
                    {Object.entries(previewSpecs).map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-2">
                        <dt className="text-brand-charcoal/60">{k}</dt>
                        <dd className="font-semibold text-brand-charcoal text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ==========================================
             PRODUCT FORM MODE
          ========================================== */
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitProduct();
            }}
            className="space-y-6 text-xs"
          >
            {/* Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-bold text-brand-charcoal mb-1">
                  Product Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Asymmetric Optical LED Monitor Light Bar"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none focus:ring-1 focus:ring-brand-emerald"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  URL Slug <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm({ ...form, slug: slugify(e.target.value) });
                  }}
                  placeholder="auto-generated-from-name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none font-mono focus:ring-1 focus:ring-brand-emerald"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Tagline <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  placeholder="Short one-line hook"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none focus:ring-1 focus:ring-brand-emerald"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value,
                      categorySlug: resolveCategorySlug(e.target.value),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  {form.category && !categories.some((c) => c.name === form.category) && (
                    <option value={form.category}>{form.category}</option>
                  )}
                </select>
                <span className="text-[10px] text-brand-charcoal/50 mt-1 block font-mono">
                  category_slug: {resolveCategorySlug(form.category)}
                </span>
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Store <span className="text-rose-500">*</span>
                </label>
                <select
                  value={form.store}
                  onChange={(e) => setForm({ ...form, store: e.target.value as StoreName })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none"
                >
                  {STORE_OPTIONS.map((store) => (
                    <option key={store} value={store}>
                      {store}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pricing & Verification */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Selling Price (₹ INR) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  step="any"
                  required
                  value={form.price || ''}
                  onChange={(e) => handlePriceChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none focus:ring-1 focus:ring-brand-emerald"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Original Price (Optional)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={form.originalPrice ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      originalPrice: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Last Verified Date <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.lastVerifiedDate}
                  onChange={(e) => setForm({ ...form, lastVerifiedDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Rating (0–5, Optional)
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={form.rating ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      rating: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="e.g. 4.5"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Rating Count (Optional)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.ratingCount ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      ratingCount: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="e.g. 1240"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Affiliate URL <span className="text-rose-500">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={form.affiliateUrl}
                  onChange={(e) => setForm({ ...form, affiliateUrl: e.target.value })}
                  placeholder="https://www.amazon.in/dp/...?tag=..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none font-mono"
                />
              </div>
            </div>

            {/* Images Section (Supabase Storage `product-images`) */}
            <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-bold text-brand-charcoal">
                    Product Images (Supabase Storage: <code className="font-mono text-brand-emerald">{PRODUCT_IMAGES_BUCKET}</code>)
                  </h4>
                  <p className="text-[11px] text-brand-charcoal/60">
                    Upload JPG, PNG, WebP, GIF, or AVIF images up to 5 MB each.
                  </p>
                </div>
              </div>

              {/* Primary Thumbnail */}
              <div className="space-y-2">
                <label className="block font-bold text-brand-charcoal">
                  Primary Thumbnail <span className="text-rose-500">*</span>
                </label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-28 h-24 rounded-xl bg-brand-white border border-brand-border overflow-hidden flex items-center justify-center shrink-0">
                    {form.thumbnail ? (
                      <img src={form.thumbnail} alt="Thumbnail preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-brand-charcoal/30" />
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-charcoal text-brand-white font-semibold cursor-pointer hover:bg-brand-emerald transition-colors">
                        {uploadingThumb ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Upload className="w-3.5 h-3.5" />
                        )}
                        <span>{form.thumbnail ? 'Replace Thumbnail' : 'Upload Thumbnail'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                          onChange={handleThumbnailUpload}
                          disabled={uploadingThumb}
                          className="hidden"
                        />
                      </label>

                      {form.thumbnail && (
                        <button
                          type="button"
                          onClick={() => setForm({ ...form, thumbnail: '' })}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 text-rose-600 font-semibold hover:bg-rose-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      )}
                    </div>

                    <input
                      type="url"
                      value={form.thumbnail}
                      onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                      placeholder="Public thumbnail URL (populated automatically on upload)"
                      className="w-full px-3 py-2 rounded-xl bg-brand-white border border-brand-border text-[11px] font-mono outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Multiple Gallery Images */}
              <div className="space-y-2 pt-2 border-t border-brand-border">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-brand-charcoal">
                    Gallery Images ({form.images.length})
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-white border border-brand-border text-brand-charcoal font-semibold cursor-pointer hover:border-brand-emerald hover:text-brand-emerald transition-colors">
                    {uploadingGallery ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                    <span>Upload Gallery Images</span>
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                      onChange={handleGalleryUpload}
                      disabled={uploadingGallery}
                      className="hidden"
                    />
                  </label>
                </div>

                {form.images.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                    {form.images.map((url, idx) => (
                      <div key={`${url}-${idx}`} className="rounded-xl bg-brand-white border border-brand-border p-2 space-y-2">
                        <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-24 object-cover rounded-lg bg-brand-softgrey" />
                        <div className="flex items-center justify-between gap-1 text-[10px]">
                          <label className="px-2 py-1 rounded bg-brand-offwhite hover:bg-brand-softgrey font-semibold cursor-pointer">
                            Replace
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                              onChange={(e) => {
                                handleReplaceGalleryImage(idx, e.target.files?.[0]);
                                e.target.value = '';
                              }}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setForm({ ...form, images: form.images.filter((_, i) => i !== idx) })
                            }
                            className="px-2 py-1 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-brand-charcoal/50">
                    No additional gallery images added yet.
                  </p>
                )}
              </div>
            </div>

            {/* Descriptions */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Detailed product overview..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none focus:ring-1 focus:ring-brand-emerald"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">
                  Editorial Review (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.editorialReview}
                  onChange={(e) => setForm({ ...form, editorialReview: e.target.value })}
                  placeholder="Optional editorial note (saved if supported by database table)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border outline-none focus:ring-1 focus:ring-brand-emerald"
                />
              </div>
            </div>

            {/* Specifications (jsonb) */}
            <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-bold text-brand-charcoal">
                  Specifications (Optional)
                </label>
                <button
                  type="button"
                  onClick={() => setSpecRows([...specRows, { key: '', value: '' }])}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-brand-white border border-brand-border font-semibold hover:border-brand-emerald"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Spec
                </button>
              </div>
              {specRows.length === 0 ? (
                <p className="text-[11px] text-brand-charcoal/50">No specifications added.</p>
              ) : (
                <div className="space-y-2">
                  {specRows.map((row, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) =>
                          setSpecRows(specRows.map((r, i) => (i === idx ? { ...r, key: e.target.value } : r)))
                        }
                        placeholder="Key (e.g. Material)"
                        className="w-1/2 px-3 py-2 rounded-xl bg-brand-white border border-brand-border outline-none"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) =>
                          setSpecRows(specRows.map((r, i) => (i === idx ? { ...r, value: e.target.value } : r)))
                        }
                        placeholder="Value (e.g. Anodized Aluminum)"
                        className="w-1/2 px-3 py-2 rounded-xl bg-brand-white border border-brand-border outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setSpecRows(specRows.filter((_, i) => i !== idx))}
                        className="p-2 rounded-lg text-rose-500 hover:bg-rose-50"
                        aria-label="Remove spec"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pros, Cons, Best For, Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pros */}
              <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2.5">
                <label className="block font-bold text-brand-charcoal">Pros (Optional)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={proInput}
                    onChange={(e) => setProInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addListItem('pros', proInput, () => setProInput(''));
                      }
                    }}
                    placeholder="Add an advantage..."
                    className="flex-1 px-3 py-2 rounded-xl bg-brand-white border border-brand-border outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addListItem('pros', proInput, () => setProInput(''))}
                    className="px-3 py-2 rounded-xl bg-brand-charcoal text-brand-white font-semibold"
                  >
                    Add
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {form.pros.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2 bg-brand-white px-3 py-1.5 rounded-lg border border-brand-border">
                      <span className="truncate">{item}</span>
                      <button type="button" onClick={() => removeListItem('pros', idx)} className="text-rose-500">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2.5">
                <label className="block font-bold text-brand-charcoal">Cons (Optional)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={conInput}
                    onChange={(e) => setConInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addListItem('cons', conInput, () => setConInput(''));
                      }
                    }}
                    placeholder="Add a trade-off..."
                    className="flex-1 px-3 py-2 rounded-xl bg-brand-white border border-brand-border outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addListItem('cons', conInput, () => setConInput(''))}
                    className="px-3 py-2 rounded-xl bg-brand-charcoal text-brand-white font-semibold"
                  >
                    Add
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {form.cons.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2 bg-brand-white px-3 py-1.5 rounded-lg border border-brand-border">
                      <span className="truncate">{item}</span>
                      <button type="button" onClick={() => removeListItem('cons', idx)} className="text-rose-500">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best For */}
              <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2.5">
                <label className="block font-bold text-brand-charcoal">Best For (Optional)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bestForInput}
                    onChange={(e) => setBestForInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addListItem('bestFor', bestForInput, () => setBestForInput(''));
                      }
                    }}
                    placeholder="e.g. Remote engineers, Hostel desks..."
                    className="flex-1 px-3 py-2 rounded-xl bg-brand-white border border-brand-border outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addListItem('bestFor', bestForInput, () => setBestForInput(''))}
                    className="px-3 py-2 rounded-xl bg-brand-charcoal text-brand-white font-semibold"
                  >
                    Add
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {form.bestFor.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2 bg-brand-white px-3 py-1.5 rounded-lg border border-brand-border">
                      <span className="truncate">{item}</span>
                      <button type="button" onClick={() => removeListItem('bestFor', idx)} className="text-rose-500">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2.5">
                <label className="block font-bold text-brand-charcoal">Tags (Optional)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addListItem('tags', tagInput, () => setTagInput(''));
                      }
                    }}
                    placeholder="Comma-separated tags..."
                    className="flex-1 px-3 py-2 rounded-xl bg-brand-white border border-brand-border outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addListItem('tags', tagInput, () => setTagInput(''))}
                    className="px-3 py-2 rounded-xl bg-brand-charcoal text-brand-white font-semibold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {form.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-white border border-brand-border text-[11px] font-medium"
                    >
                      {tag}
                      <button type="button" onClick={() => removeListItem('tags', idx)} className="text-rose-500">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Boolean Flags */}
            <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border space-y-2">
              <p className="font-bold text-brand-charcoal">Visibility &amp; Placement Toggles</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-1">
                {(
                  [
                    ['published', 'Published'],
                    ['featured', 'Featured'],
                    ['trending', 'Trending'],
                    ['under999', 'Under ₹999'],
                    ['editorsPick', "Editor's Pick"],
                    ['newArrival', 'New Arrival'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer bg-brand-white px-3 py-2 rounded-xl border border-brand-border">
                    <input
                      type="checkbox"
                      checked={Boolean(form[key])}
                      onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                      className="w-4 h-4 accent-brand-emerald rounded"
                    />
                    <span className="font-semibold text-brand-charcoal">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* Footer Action Bar */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="px-4 py-2.5 rounded-xl bg-brand-softgrey text-brand-charcoal font-semibold text-xs hover:bg-brand-border"
          >
            Cancel
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => submitProduct(false)}
              disabled={saving || uploadingThumb || uploadingGallery}
              className="px-4 py-2.5 rounded-xl bg-brand-white border border-brand-border text-brand-charcoal font-bold text-xs hover:bg-brand-offwhite disabled:opacity-50"
            >
              Save as Draft
            </button>

            <button
              type="button"
              onClick={() => submitProduct(true)}
              disabled={saving || uploadingThumb || uploadingGallery}
              className="px-5 py-2.5 rounded-xl bg-brand-emerald text-brand-white font-bold text-xs hover:bg-brand-emeraldDark transition-colors shadow-subtle disabled:opacity-50 inline-flex items-center gap-1.5"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{isNew ? 'Publish Product' : 'Save & Publish'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
