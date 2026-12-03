import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Calendar } from 'lucide-react';
import { guideService } from '@/lib/supabase';
import { AdSenseSlot } from '@/components/AdSenseSlot';

export const metadata = {
  title: 'Editorial Guides & Reviews — SHREORA',
  description: 'Original in-depth buying guides, workspace breakdowns, and lifestyle utility reviews from the SHREORA editorial team. Shop smarter, not harder.',
};

export default async function GuidesPage() {
  const guides = await guideService.getAll();
  const featuredGuide = guides[0];
  const remainingGuides = guides.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Magazine Masthead */}
      <div className="border-b border-brand-border pb-8 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1.5">
          <BookOpen className="w-4 h-4" />
          The SHREORA Journal
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          Product Guides &amp; Field Reports
        </h1>
        <p className="text-sm text-brand-charcoal/70 mt-2 leading-relaxed">
          Original, field-tested articles that explore ergonomic workflows, travel strategies, and tools that make everyday life smoother.
        </p>
      </div>

      {/* Featured Lead Story */}
      {featuredGuide && (
        <article className="relative rounded-3xl overflow-hidden bg-brand-white border border-brand-border shadow-card hover:shadow-cardHover transition-all grid grid-cols-1 lg:grid-cols-12 group">
          <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-brand-softgrey">
            <img
              src={featuredGuide.coverImage}
              alt={featuredGuide.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-charcoal text-brand-white">
                Featured Cover Story
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-brand-charcoal/60">
                <span className="font-semibold text-brand-emerald">{featuredGuide.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{featuredGuide.readTime}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{featuredGuide.publishDate}</span>
              </div>

              <Link href={`/guides/${featuredGuide.slug}`}>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-charcoal group-hover:text-brand-emerald transition-colors leading-tight">
                  {featuredGuide.title}
                </h2>
              </Link>

              <p className="text-sm text-brand-charcoal/80 leading-relaxed font-medium">
                {featuredGuide.subtitle}
              </p>

              <p className="text-xs text-brand-charcoal/60 leading-relaxed line-clamp-3">
                {featuredGuide.excerpt}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-brand-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={featuredGuide.author.avatar}
                  alt={featuredGuide.author.name}
                  className="w-8 h-8 rounded-full object-cover border border-brand-border"
                />
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">{featuredGuide.author.name}</p>
                  <p className="text-[10px] text-brand-charcoal/50">{featuredGuide.author.role}</p>
                </div>
              </div>

              <Link
                href={`/guides/${featuredGuide.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold px-4 py-2 rounded-full bg-brand-charcoal text-brand-white hover:bg-brand-emerald transition-colors"
              >
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Grid of Remaining Stories */}
      <div className="space-y-6">
        <h3 className="font-display font-bold text-2xl text-brand-charcoal">
          Recent Articles &amp; Blueprints
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {remainingGuides.map((guide) => (
            <article
              key={guide.id}
              className="group flex flex-col bg-brand-white rounded-3xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-cardHover transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-softgrey">
                <img
                  src={guide.coverImage}
                  alt={guide.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-brand-charcoal/90 text-brand-white backdrop-blur-md">
                    {guide.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-brand-charcoal/50 mb-2">
                    <span>{guide.readTime}</span>
                    <span>•</span>
                    <span>{guide.publishDate}</span>
                  </div>

                  <Link href={`/guides/${guide.slug}`}>
                    <h3 className="font-display font-bold text-lg text-brand-charcoal group-hover:text-brand-emerald transition-colors leading-snug">
                      {guide.title}
                    </h3>
                  </Link>

                  <p className="mt-2 text-xs text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={guide.author.avatar}
                      alt={guide.author.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs font-semibold text-brand-charcoal">
                      {guide.author.name}
                    </span>
                  </div>

                  <Link
                    href={`/guides/${guide.slug}`}
                    className="text-xs font-bold text-brand-emerald group-hover:underline inline-flex items-center gap-1"
                  >
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <AdSenseSlot slotId="guides-catalog-1" format="horizontal" />
    </div>
  );
}

