import { categoryService, guideService, collectionService, isSupabaseConfigured } from '@/lib/supabase';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Control Center — SHREORA',
  description: 'Manage SHREORA products, upload images, update affiliate links, and maintain editorial content.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const [categories, guides, collections] = await Promise.all([
    Promise.resolve(categoryService.getAll()),
    guideService.getAll(),
    Promise.resolve(collectionService.getAll()),
  ]);

  return (
    <AdminDashboardClient
      categories={categories}
      guides={guides}
      collections={collections}
      isSupabaseConnected={isSupabaseConfigured}
    />
  );
}
