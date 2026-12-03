import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { guideService, productService } from '@/lib/supabase';
import { formatINR } from '@/lib/utils';
import { ProductCard } from '@/components/ProductCard';
import { AdSenseSlot } from '@/components/AdSenseSlot';

interface GuidePageProps {
  params: { slug: string };
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: GuidePageProps) {
  const guide = await guideService.getBySlug(params.slug);
  if (!guide) return { title: 'Guide Not Found — SHREORA' };

  return {
    title: `${guide.title} — SHREORA Editorial`,
    description: guide.excerpt,
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      images: [{ url: guide.coverImage }],
      type: 'article',
      publishedTime: guide.publishDate,
      authors: [guide.author.name],
    },
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const guide = await guideService.getBySlug(params.slug);
  if (!guide) notFound();

  const allGuides = await guideService.getAll();
  const allProducts = await productService.getAll();

  const relatedGuides = allGuides.filter(g => g.id !== guide.id).slice(0, 2);

  // Map products featured in this guide
  const featuredProducts = allProducts.filter(p =>
    guide.featuredProductIds.includes(p.id)
  );

  // Schema.org Article structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.excerpt,
    image: [guide.coverImage],
    datePublished: guide.publishDate,
    author: {
      '@type': 'Person',
      name: guide.author.name,
      jobTitle: guide.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SHREORA',
      url: 'https://shreora.in',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Breadcrumb */}
        <div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/60 hover:text-brand-charcoal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to all guides
          </Link>
        </div>

        {/* Article Masthead */}
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-emerald">
            <span className="px-2.5 py-1 rounded-full bg-brand-sage text-brand-charcoal font-bold uppercase tracking-wider">
              {guide.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-brand-charcoal/60">
              <Clock className="w-3.5 h-3.5" /> {guide.readTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-brand-charcoal/60">
              <Calendar className="w-3.5 h-3.5" /> {guide.publishDate}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal leading-[1.15]">
            {guide.title}
          </h1>

          <p className="text-base sm:text-lg text-brand-charcoal/70 leading-relaxed font-medium">
            {guide.subtitle}
          </p>

          {/* Author Block */}
          <div className="pt-4 flex items-center justify-between border-t border-brand-border">
            <div className="flex items-center gap-3">
              <img
                src={guide.author.avatar}
                alt={guide.author.name}
                className="w-10 h-10 rounded-full object-cover border border-brand-border"
              />
              <div>
                <p className="text-xs font-bold text-brand-charcoal">{guide.author.name}</p>
                <p className="text-[11px] text-brand-charcoal/50">{guide.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-brand-charcoal/60">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" /> Independent Editorial
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-brand-softgrey shadow-card">
          <img
            src={guide.coverImage}
            alt={guide.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Affiliate Disclosure Notice */}
        <div className="p-4 rounded-2xl bg-brand-offwhite border border-brand-border text-xs text-brand-charcoal/70 leading-relaxed">
          <strong className="text-brand-charcoal">Editorial &amp; Affiliate Disclosure:</strong> All recommendations in this guide are independently chosen by our writers and editors. If you purchase through our links, SHREORA may earn a referral commission from Amazon or Flipkart at no extra cost to you.
        </div>

        {/* Table of Contents */}
        {guide.tableOfContents && guide.tableOfContents.length > 0 && (
          <nav aria-label="Table of Contents" className="p-6 rounded-3xl bg-brand-white border border-brand-border shadow-subtle space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-charcoal flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-brand-emerald" />
              In This Guide
            </h3>
            <ul className="space-y-1.5 text-xs">
              {guide.tableOfContents.map((toc) => (
                <li key={toc.id}>
                  <a
                    href={`#${toc.id}`}
                    className="text-brand-charcoal/80 hover:text-brand-emerald transition-colors font-medium hover:underline block py-0.5"
                  >
                    {toc.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Article Body Content */}
        <div className="space-y-6 text-sm sm:text-base text-brand-charcoal/85 leading-relaxed font-sans">
          {guide.content.map((block, idx) => {
            if (block.type === 'heading') {
              if (block.level === 2) {
                return (
                  <h2
                    key={idx}
                    className="font-display font-bold text-2xl sm:text-3xl text-brand-charcoal pt-6 scroll-mt-24"
                  >
                    {block.value}
                  </h2>
                );
              }
              return (
                <h3
                  key={idx}
                  className="font-display font-bold text-xl text-brand-charcoal pt-4 scroll-mt-24"
                >
                  {block.value}
                </h3>
              );
            }

            if (block.type === 'paragraph') {
              return (
                <p key={idx} className="leading-relaxed">
                  {block.value}
                </p>
              );
            }

            if (block.type === 'product_highlight' && block.productId) {
              const product = allProducts.find(p => p.id === block.productId);
              if (!product) return null;

              return (
                <div
                  key={idx}
                  className="my-8 rounded-3xl bg-brand-white border border-brand-border p-5 sm:p-6 shadow-subtle flex flex-col sm:flex-row gap-5 items-center"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="w-full sm:w-40 h-32 object-cover rounded-2xl bg-brand-softgrey shrink-0"
                  />
                  <div className="flex-1 space-y-2">
                    <span className="text-[11px] font-semibold text-brand-emerald uppercase tracking-wider">
                      Featured Pick • {product.category}
                    </span>
                    <Link href={`/finds/${product.slug}`}>
                      <h4 className="font-display font-bold text-base text-brand-charcoal hover:text-brand-emerald transition-colors">
                        {product.name}
                      </h4>
                    </Link>
                    <p className="text-xs text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                      {product.tagline}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-display font-extrabold text-base text-brand-charcoal">
                        {formatINR(product.price)}
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/finds/${product.slug}`}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-brand-softgrey text-brand-charcoal hover:bg-brand-sage"
                        >
                          Review
                        </Link>
                        <a
                          href={product.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-brand-emerald text-brand-white hover:bg-brand-emeraldDark"
                        >
                          <span>Buy on {product.store}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* AdSense In-Article Placement */}
        <AdSenseSlot slotId="guide-body-bottom" format="horizontal" />

        {/* Featured Products Grid */}
        {featuredProducts.length > 0 && (
          <section className="pt-10 border-t border-brand-border space-y-6">
            <h3 className="font-display font-bold text-2xl text-brand-charcoal">
              Products Featured in This Story
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="pt-10 border-t border-brand-border space-y-6">
            <h3 className="font-display font-bold text-2xl text-brand-charcoal">
              More From The Journal
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedGuides.map((g) => (
                <Link
                  key={g.id}
                  href={`/guides/${g.slug}`}
                  className="group p-5 rounded-2xl bg-brand-white border border-brand-border hover:shadow-cardHover transition-all flex items-center gap-4"
                >
                  <img
                    src={g.coverImage}
                    alt={g.title}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-emerald">
                      {g.category}
                    </span>
                    <h4 className="font-display font-bold text-sm text-brand-charcoal group-hover:text-brand-emerald transition-colors line-clamp-2">
                      {g.title}
                    </h4>
                    <p className="text-xs text-brand-charcoal/50 mt-1">{g.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

