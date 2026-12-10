'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_ARTICLES, Article } from '@/lib/mock-data';
import {
  FileText,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  Eye,
  Clock,
  X,
} from 'lucide-react';

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Heart Health',
    excerpt: '',
    readTime: '5 min read',
    authorName: 'Dr. Sarah Mitchell, MD',
  });

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.author.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Article = {
      id: `art-${Date.now()}`,
      slug: newArticle.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newArticle.title,
      excerpt: newArticle.excerpt,
      content: [newArticle.excerpt, 'Clinical wellness insights provided by our expert medical staff.'],
      author: {
        name: newArticle.authorName,
        role: 'Faculty Specialist',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
        credentials: 'Board-Certified',
      },
      category: newArticle.category,
      readTime: newArticle.readTime,
      publishedDate: 'Just now',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      tags: [newArticle.category],
    };

    setArticles([created, ...articles]);
    setShowAddModal(false);
    setNewArticle({
      title: '',
      category: 'Heart Health',
      excerpt: '',
      readTime: '5 min read',
      authorName: 'Dr. Sarah Mitchell, MD',
    });
  };

  const handleDelete = (id: string) => {
    setArticles(articles.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Health Knowledge Hub & CMS</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Author and publish peer-reviewed patient education articles and clinical guides.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="text-xs font-bold h-10 px-4 shadow-sm"
        >
          <Plus className="w-4 h-4 mr-1.5" /> New Article
        </Button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] shadow-sm flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search article by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>

        <span className="text-xs text-[#55666B] font-medium hidden sm:block">
          Published Articles: <strong>{articles.length}</strong>
        </span>
      </div>

      {/* Articles Table */}
      <div className="bg-white rounded-xl border border-[#DCE4E2] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFBFD] border-b border-[#DCE4E2] text-[#55666B] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">Article</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Author</th>
                <th className="py-4 px-6">Read Time</th>
                <th className="py-4 px-6">Published</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4E2]">
              {filtered.map((art) => (
                <tr key={art.id} className="hover:bg-[#F7F8F5]/60 transition-colors">
                  <td className="py-4 px-6 max-w-sm">
                    <p className="font-bold text-[#162226] truncate">{art.title}</p>
                    <p className="text-[11px] text-[#55666B] line-clamp-1">{art.excerpt}</p>
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant="primary">{art.category}</Badge>
                  </td>
                  <td className="py-4 px-6 font-semibold text-[#162226]">
                    {art.author.name}
                  </td>
                  <td className="py-4 px-6 text-[#55666B]">
                    {art.readTime}
                  </td>
                  <td className="py-4 px-6 text-[#55666B] font-medium">
                    {art.publishedDate}
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant="success">Published</Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => handleDelete(art.id)}
                      className="p-1.5 text-[#DC5555] hover:bg-[#FFF5F5] rounded-xl transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Article Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-lg w-full border border-[#DCE4E2] shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Create Health Article</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Article Headline *</label>
                <Input
                  required
                  placeholder="e.g. Managing Hypertension Through Zone-2 Aerobic Training"
                  value={newArticle.title}
                  onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                  className="bg-[#F7F8F5]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Category</label>
                  <select
                    value={newArticle.category}
                    onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl text-xs font-semibold"
                  >
                    <option>Heart Health</option>
                    <option>Neurology</option>
                    <option>Pediatrics</option>
                    <option>Dermatology</option>
                    <option>Wellness</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Author</label>
                  <Input
                    value={newArticle.authorName}
                    onChange={(e) => setNewArticle({ ...newArticle, authorName: e.target.value })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Article Excerpt</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Short introductory summary for cards..."
                  value={newArticle.excerpt}
                  onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                  className="w-full p-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl text-xs outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Publish to Health Library
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
