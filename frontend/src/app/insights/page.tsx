import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { withPageOpenGraph } from '@/config/pageMetadata';
import { PageHero } from '@/components/common/PageHero';
import { insights } from '@/data/insights';

export const metadata: Metadata = withPageOpenGraph('/insights', {
  alternates: { canonical: '/insights' },
  title: 'Legal Insights & Publications | Premium Indian Law Firm',
  description: insights[0]?.summary,
});

export default function InsightsPage() {
  return (
    <main className="bg-ivory-50">
      <PageHero
        title="Legal Insights"
        description="Perspectives on emerging legal trends, regulatory developments, and complex jurisprudence."
      />

      <section className="pt-20 pb-10 md:pb-12 lg:pb-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {insights.map((insight) => (
            <Link
              key={insight.slug}
              href={`/insights/${insight.slug}`}
              className="group flex flex-col h-full bg-white border border-charcoal-100 shadow-sm hover:shadow-md transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-charcoal-50">
                <Image
                  src={insight.image}
                  alt={insight.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h2 className="line-clamp-4 font-heading !text-[1.429rem] md:!text-[1.716rem] font-medium leading-snug text-gold-600 mb-1 transition-colors">
                  {insight.title}
                </h2>
                <p className="text-sm font-semibold uppercase tracking-wider text-charcoal-500 mb-4">
                  {insight.category} <span className="mx-1">·</span> {insight.date}
                </p>
                <p className="line-clamp-3 text-sm leading-relaxed text-charcoal-600 mb-6">
                  {insight.summary}
                </p>

                <span className="mt-auto inline-flex items-center text-sm font-medium text-navy-600 uppercase tracking-wider group-hover:text-gold-600 transition-colors border-t border-charcoal-100 pt-4">
                  Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
