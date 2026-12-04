import { notFound } from 'next/navigation';
import { productService } from '@/lib/supabase';
import { ProductDetailClient } from '@/components/ProductDetailClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await productService.getBySlug(params.slug);
  if (!product) return { title: 'Product Not Found — SHREORA' };

  return {
    title: `${product.name} — SHREORA`,
    description: `${product.tagline}. Price: ₹${product.price} on ${product.store}. Verified editorial review, pros & cons.`,
    openGraph: {
      title: `${product.name} — SHREORA`,
      description: product.tagline,
      images: [{ url: product.thumbnail }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await productService.getBySlug(params.slug);
  if (!product) notFound();

  const allProducts = await productService.getAll();

  // Related products from same category
  const relatedProducts = allProducts
    .filter(p => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  // Alternatives from similar price point or tags
  const alternatives = allProducts
    .filter(p => p.id !== product.id && !relatedProducts.some(r => r.id === p.id))
    .slice(0, 4);

  // Schema.org Product structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: 'https://schema.org/InStock',
      url: product.affiliateUrl,
      priceValidUntil: '2027-12-31',
    },
    review: {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: product.rating || '4.5',
      },
      author: {
        '@type': 'Organization',
        name: 'SHREORA Editorial Team',
      },
      reviewBody: product.editorialReview,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        alternatives={alternatives}
      />
    </>
  );
}

