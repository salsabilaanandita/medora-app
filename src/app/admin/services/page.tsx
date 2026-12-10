'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_SERVICES, MedicalService } from '@/lib/mock-data';
import {
  Layers,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  X,
  Stethoscope,
  HeartPulse,
} from 'lucide-react';

export default function AdminServicesPage() {
  const [services, setServices] = useState<MedicalService[]>(INITIAL_SERVICES);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newService, setNewService] = useState({
    name: '',
    category: 'Specialist' as 'Specialist' | 'Preventive' | 'Diagnostic' | 'Therapy',
    description: '',
    specialistsCount: 8,
    startingPrice: 120,
  });

  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    const created: MedicalService = {
      id: `srv-${Date.now()}`,
      name: newService.name,
      category: newService.category,
      description: newService.description,
      icon: 'Stethoscope',
      specialistsCount: Number(newService.specialistsCount),
      startingPrice: Number(newService.startingPrice),
      features: ['Clinical Evaluation', 'Diagnostic Review', 'Tailored Care Plan'],
    };
    setServices([created, ...services]);
    setShowAddModal(false);
    setNewService({
      name: '',
      category: 'Specialist',
      description: '',
      specialistsCount: 8,
      startingPrice: 120,
    });
  };

  const handleDelete = (id: string) => {
    setServices(services.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Clinical Department & Services Catalog</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Configure healthcare offerings, specialist allocations, and baseline consultation price points.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="text-xs font-bold h-10 px-4 shadow-sm"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add New Service
        </Button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] shadow-sm flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search service by title or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>

        <span className="text-xs text-[#55666B] font-medium hidden sm:block">
          Active Services: <strong>{services.length}</strong>
        </span>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => (
          <Card key={service.id} className="border border-[#DCE4E2] bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <Badge variant="primary">{service.category}</Badge>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="p-1.5 text-[#DC5555] hover:bg-[#FFF5F5] rounded-xl transition-colors cursor-pointer"
                  title="Remove Service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#162226]">{service.name}</h3>
                <p className="text-xs text-[#55666B] mt-1 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#DCE4E2] flex items-center justify-between text-xs">
              <span className="text-[#55666B]">{service.specialistsCount} Specialists</span>
              <span className="font-bold text-[#0D5C63]">From ${service.startingPrice}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Service Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-md w-full border border-[#DCE4E2] shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Add Medical Service</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddService} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Department / Service Name</label>
                <Input
                  required
                  placeholder="e.g. Pulmonology & Respiratory Care"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  className="bg-[#F7F8F5]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Category</label>
                  <select
                    value={newService.category}
                    onChange={(e) => setNewService({ ...newService, category: e.target.value as any })}
                    className="w-full h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl text-xs font-semibold"
                  >
                    <option>Specialist</option>
                    <option>Preventive</option>
                    <option>Diagnostic</option>
                    <option>Therapy</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Starting Price ($)</label>
                  <Input
                    type="number"
                    value={newService.startingPrice}
                    onChange={(e) => setNewService({ ...newService, startingPrice: Number(e.target.value) })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Clinical Description</label>
                <textarea
                  required
                  rows={3}
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  className="w-full p-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl text-xs outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Publish Service
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
