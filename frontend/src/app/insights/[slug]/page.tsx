import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { withPageOpenGraph } from '@/config/pageMetadata';
import { insights } from '@/data/insights';
import firmOverviewStyles from '@/components/FirmOverview.module.css';

export async function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);

  if (!insight) {
    return withPageOpenGraph('/insights', {
      title: 'Insight Not Found',
      alternates: { canonical: '/insights' },
    });
  }

  return withPageOpenGraph(`/insights/${slug}`, {
    title: insight.title,
    description: insight.summary,
    alternates: { canonical: `/insights/${slug}` },
  });
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);

  if (!insight) notFound();

  return (
    <main className="bg-[#faf8f5]">
      <header className="flex min-h-[40svh] items-center bg-[#081323] pb-12 pt-24 text-white md:pt-28">
        <div className="mx-auto w-full max-w-[80rem] px-6 lg:px-12">
          <p className={`${firmOverviewStyles.calligraphyLabel} mb-3 font-heading text-2xl italic leading-[1.35]`}>
            {insight.category || 'Insights'}
          </p>
          <h1 className="mb-5 max-w-5xl font-heading text-3xl font-medium leading-tight text-white md:text-4xl lg:text-5xl">
            {insight.title}
          </h1>
          <p className="text-sm leading-relaxed text-ivory-200">
            By {insight.author} <span className="mx-2">·</span> {insight.date}
          </p>
        </div>
      </header>

      <article className="pb-12 pt-12 md:pb-14 md:pt-16 lg:pb-16 lg:pt-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden border border-charcoal-200 bg-ivory-100 md:mb-10">
            <Image
              src={insight.image}
              alt={insight.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) calc(100vw - 3rem), (max-width: 896px) calc(100vw - 3rem), 832px"
              className="object-cover"
            />
          </div>
          <div className="space-y-6 text-left">
            {insight.body.map((paragraph) => (
              <p key={paragraph} className="mb-0 text-sm leading-[1.75] text-[#3a3a4e]">
                {paragraph}
              </p>
            ))}
          </div>
          <Link
            href="/insights"
            className="mt-8 inline-flex font-medium text-gold-600 underline-offset-4 transition-colors hover:text-gold-700 hover:underline"
          >
            Back to Insights <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
