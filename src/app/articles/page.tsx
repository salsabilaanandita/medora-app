'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Input } from '@/components/ui/input';
import { INITIAL_ARTICLES } from '@/lib/mock-data';
import { Search, ArrowUpRight } from 'lucide-react';
import {
  Reveal,
  SplitText,
  ParallaxImage,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/primitives';

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Heart Health', 'Neurology', 'Pediatrics', 'Dermatology'];

  const filteredArticles = INITIAL_ARTICLES.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.author.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const featured = INITIAL_ARTICLES.find((a) => a.featured) || INITIAL_ARTICLES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Editorial Magazine Header */}
      <section className="bg-white border-b border-[#DCE4E2] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                Clinical Editorial
              </p>
              <SplitText
                as="h1"
                immediate
                text="Health Knowledge Library"
                className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#162226]"
              />
              <p className="text-base text-[#55666B] leading-relaxed">
                Evidence-based medical guides, preventive screenings, and specialist insights written by MEDORA physicians.
              </p>
            </div>

            <div className="w-full lg:w-80 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
              <Input
                type="text"
                placeholder="Search articles or authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 text-sm bg-[#F7F8F5]"
              />
            </div>
          </div>

          {/* Hairline Category Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EFF3F1]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0D5C63] text-white'
                    : 'bg-[#F7F8F5] text-[#55666B] hover:bg-[#E4F3EF] hover:text-[#0D5C63]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-14">
        {/* Featured Article Split */}
        {selectedCategory === 'All' && !searchQuery && (
          <Reveal variant="fadeUp">
            <Link href={`/articles/${featured.id}`} className="block group">
              <div className="bg-white border border-[#DCE4E2] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-[#0D5C63]/40 transition-colors">
                <ParallaxImage
                  src={featured.image}
                  fallbackSrc="/images/consultation-care.jpg"
                  alt={featured.title}
                  clipReveal
                  className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-[#EFF3F1]"
                  imgClassName="group-hover:scale-103 transition-transform duration-700 ease-out"
                />
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-3 py-1 rounded">
                    Featured · {featured.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#162226] group-hover:text-[#0D5C63] transition-colors leading-snug">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-[#55666B] leading-relaxed line-clamp-3">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#EFF3F1] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={featured.author.avatar}
                      alt={featured.author.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                      }}
                      className="w-10 h-10 rounded-full object-cover object-top"
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-[#162226]">{featured.author.name}</p>
                      <p className="text-[#55666B]">{featured.author.credentials}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#55666B] font-medium inline-flex items-center gap-1">
                    {featured.readTime} <ArrowUpRight className="w-4 h-4 text-[#0D5C63]" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
          </Reveal>
        )}

        {/* Recent Articles Grid */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-[#DCE4E2] pb-3">
            <h3 className="text-xl font-bold text-[#162226]">Recent Clinical Guides</h3>
            <span className="text-xs text-[#55666B]">{filteredArticles.length} articles</span>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-14 text-center">
              <p className="text-base font-bold text-[#162226]">No articles found</p>
              <p className="text-sm text-[#55666B] mt-1">Try another search query or category filter.</p>
            </div>
          ) : (
            <StaggerContainer
              key={`${selectedCategory}-${filteredArticles.length}`}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {filteredArticles.map((article) => (
                <StaggerItem key={article.id}>
                  <Link href={`/articles/${article.id}`} className="group block h-full">
                  <div className="h-full bg-white border border-[#DCE4E2] hover:border-[#0D5C63]/40 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-[#EFF3F1]">
                        <img
                          src={article.image}
                          alt={article.title}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/consultation-care.jpg';
                          }}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                        />
                      </div>
                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-[#55666B]">
                          <span className="font-semibold text-[#1F7A63]">{article.category}</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h4 className="text-base font-bold text-[#162226] group-hover:text-[#0D5C63] transition-colors leading-snug">
                          {article.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#55666B] line-clamp-2 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[#EFF3F1] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <img
                          src={article.author.avatar}
                          alt={article.author.name}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                          }}
                          className="w-7 h-7 rounded-full object-cover object-top"
                        />
                        <span className="font-semibold text-[#162226]">{article.author.name}</span>
                      </div>
                      <span className="text-[#55666B]">{article.publishedDate}</span>
                    </div>
                  </div>
                </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
