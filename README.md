# PICKORA — Premium Product Discovery Platform

> **Shop smarter, not harder.**  
> An editorial product discovery destination curating high-utility everyday items, clever gadgets, desk upgrades, and worthwhile lifestyle deals for modern Indian online shoppers.

---

## 🌟 Highlights & Architecture

- **Editorial Visual Identity:**
  - Bespoke color palette: Warm off-white (`#F8F8F5`), Deep charcoal (`#171A19`), Emerald green (`#167A56`), Muted sage (`#DDE9E1`), and Soft grey (`#E9EBE8`).
  - Editorial typography: **Manrope** for interface & headings, **Inter** for readable body prose.
  - Zero generic template elements: Asymmetric product cards, curated photography, subtle motion, intentional whitespace.

- **Interactive Core Features:**
  - 🔍 **Global Instant Search (`⌘K` / `Ctrl+K`):** Real-time search across products, categories, tags, and editorial guides with quick suggestion chips.
  - 📑 **Dynamic Catalog (`/finds`):** Multi-faceted filtering by category, store (Amazon India, Flipkart, etc.), price range, Under ₹999 quick toggle, and sorting (Price low-high, high-low, newest, featured).
  - ⚖️ **Product Comparison Engine (`/compare`):** Select up to 3 products to evaluate verified prices, store platforms, technical specifications, genuine advantages (pros), and trade-offs (cons) side-by-side.
  - 🔖 **Private Saved Finds / Wishlist (`/saved`):** Bookmark products instantly with client-side reactive badge count and zero required logins.
  - ⏱️ **Recently Viewed History:** Automatically tracked in local storage.
  - 📖 **The Journal / Editorial Magazine (`/guides` & `/guides/[slug]`):** In-depth original guides (e.g. "10 Useful Gadgets Every Student Should Know About", "Best Desk Accessories for a Productive Workspace") featuring tables of contents, author bios, and inline product highlights.
  - 🔒 **Admin Control Center (`/admin`):** Protected dashboard to manage products (add, edit, delete, toggle published, toggle featured, update prices, change affiliate URLs) and manage guides. Passkey: `usefulfinds2026`.
  - ⚡ **Dual Supabase Integration:** Works seamlessly with Supabase (via PostgreSQL and Row Level Security) or gracefully falls back to persistent storage when keys are not yet configured. Includes a ready-to-run `supabase-schema.sql`.
  - 🛡️ **AdSense & Legal Compliance:** Includes complete pages for `/about`, `/contact`, `/editorial-policy`, `/affiliate-disclosure`, `/privacy` (DPDP Act 2023 ready), and `/terms`. Reusable `<AdSenseSlot />` components ready to activate.

---

## 🚀 Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
npm run start
```

---

## 🗄️ Supabase Setup (Optional Live Sync)

1. Create a project at [supabase.com](https://supabase.com).
2. Open your Supabase project's **SQL Editor** and paste the contents of `supabase-schema.sql`. Click **Run**.
3. Create a `.env.local` file in the project root:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
4. Product updates and additions will now sync directly to your live Supabase database!

---

## 🔑 Admin Access

- Route: `/admin`
- Default Passkey: `usefulfinds2026`
- Capabilities:
  - Add new products with auto-slug generation
  - Edit pricing (INR), affiliate links, image URLs, tags
  - Toggle Published / Draft status
  - Toggle Featured & Trending flags
  - Inspect full SQL schema for Supabase

