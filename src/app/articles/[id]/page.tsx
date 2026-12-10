'use client';

import React, { use, Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { INITIAL_ARTICLES } from '@/lib/mock-data';
import { ArrowLeft, Clock, Calendar, ShieldAlert } from 'lucide-react';
import { Reveal, SplitText, ParallaxImage } from '@/components/motion/primitives';

function ArticleDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const article = INITIAL_ARTICLES.find((a) => a.id === resolvedParams.id) || INITIAL_ARTICLES[0];

  if (!article) {
    notFound();
  }

  const relatedArticles = INITIAL_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Breadcrumb strip */}
      <div className="bg-white py-3.5 border-b border-[#DCE4E2]">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6 flex items-center justify-between text-xs text-[#55666B]">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 hover:text-[#0D5C63] font-semibold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Articles
          </Link>
          <div className="flex items-center gap-2">
            <span>Health Library</span>
            <span>/</span>
            <span className="text-[#0D5C63] font-semibold">{article.category}</span>
          </div>
        </div>
      </div>

      <article className="max-w-[880px] mx-auto px-4 sm:px-6 py-12 flex-1 w-full space-y-10">
        {/* Editorial Article Header */}
        <header className="space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-3 py-1 rounded">
            {article.category}
          </span>
          <SplitText
            as="h1"
            immediate
            text={article.title}
            className="text-3xl sm:text-5xl font-extrabold text-[#162226] leading-[1.1] tracking-[-0.03em]"
          />
          <p className="text-base sm:text-lg text-[#55666B] leading-relaxed">{article.excerpt}</p>

          <div className="pt-4 border-t border-[#DCE4E2] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                }}
                className="w-11 h-11 rounded-full object-cover object-top shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-[#162226]">{article.author.name}</p>
                <p className="text-xs text-[#55666B]">
                  {article.author.role} · {article.author.credentials}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#55666B]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0D5C63]" /> {article.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0D5C63]" /> {article.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* Hero image */}
        <ParallaxImage
          src={article.image}
          fallbackSrc="/images/consultation-care.jpg"
          alt={article.title}
          clipReveal
          className="rounded-xl bg-[#EFF3F1] aspect-[16/9] max-h-[460px]"
        />

        {/* Reading Column */}
        <Reveal variant="fadeUp" className="bg-white border border-[#DCE4E2] rounded-xl p-7 sm:p-12 space-y-6 text-[#162226] leading-relaxed text-base">
          {article.content.map((paragraph, index) => (
            <p key={index} className="text-[#162226] text-base leading-relaxed">
              {paragraph}
            </p>
          ))}

          {/* Editorial Pullquote */}
          <div className="my-8 p-7 bg-[#E4F3EF]/70 border-l-2 border-[#0D5C63] space-y-2">
            <p className="text-lg font-semibold text-[#093B40] leading-relaxed">
              “Proactive screening and early biomarker monitoring turn potential chronic conditions into completely manageable lifestyle adjustments.”
            </p>
            <p className="text-xs text-[#55666B] font-medium">— MEDORA Clinical Advisory Panel</p>
          </div>

          <p className="text-[#162226] text-base leading-relaxed">
            By engaging with your primary care provider or specialist regularly, personalized risk profiles allow preventative therapeutics to be introduced decades before clinical endpoints manifest.
          </p>

          {/* Medical Review Disclaimer */}
          <div className="mt-8 flex items-start gap-3 bg-[#F7F8F5] border border-[#DCE4E2] p-5 rounded-lg text-xs text-[#55666B]">
            <ShieldAlert className="w-5 h-5 text-[#0D5C63] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#162226]">Medical Disclaimer</p>
              <p className="mt-0.5 leading-relaxed">
                This content is curated for educational purposes only and does not substitute for personalized medical diagnosis or clinical treatment. Always consult a licensed physician for individual health conditions.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Related Articles */}
        <div className="pt-4 space-y-6">
          <h3 className="text-xl font-bold text-[#162226] border-b border-[#DCE4E2] pb-3">
            Related Health Guides
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <Link key={rel.id} href={`/articles/${rel.id}`} className="group block">
                <div className="bg-white border border-[#DCE4E2] hover:border-[#0D5C63]/40 rounded-xl overflow-hidden transition-all duration-200">
                  <div className="h-36 overflow-hidden bg-[#EFF3F1]">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/consultation-care.jpg';
                      }}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-[11px] font-semibold text-[#1F7A63] uppercase">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold text-[#162226] group-hover:text-[#0D5C63] transition-colors line-clamp-2 leading-snug">
                      {rel.title}
                    </h4>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <PublicFooter />
    </div>
  );
}

export default function ArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F8F5]" />}>
      <ArticleDetailContent params={params} />
    </Suspense>
  );
}
