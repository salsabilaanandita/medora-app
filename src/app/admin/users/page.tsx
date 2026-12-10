'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  createDoctorAccount,
  isAccountSuspended,
  listDoctorAccounts,
  listPatientAccounts,
  setAccountSuspended,
} from '@/lib/auth';
import { Eye, Plus, Search, X } from 'lucide-react';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  lastLogin: string;
  status: 'active' | 'suspended';
  temporaryPassword?: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<SystemUser[]>([
    {
      id: 'usr-1',
      name: 'Alexander Chen',
      email: 'alexander.chen@medora-health.com',
      role: 'patient',
      lastLogin: 'Today, 09:15 AM',
      status: 'active',
    },
    {
      id: 'usr-2',
      name: 'Dr. Sarah Mitchell, MD',
      email: 'sarah.mitchell@medora-health.com',
      role: 'doctor',
      lastLogin: 'Today, 08:30 AM',
      status: 'active',
    },
    {
      id: 'demo-admin',
      name: 'System Administrator',
      email: 'admin@medora.demo',
      role: 'admin',
      lastLogin: 'Today, 10:00 AM',
      status: 'active',
    },
    {
      id: 'usr-4',
      name: 'Dr. James Wilson, MD',
      email: 'james.wilson@medora-health.com',
      role: 'doctor',
      lastLogin: 'Yesterday, 04:10 PM',
      status: 'active',
    },
    {
      id: 'usr-5',
      name: 'Maria Santos',
      email: 'maria.santos@example.com',
      role: 'patient',
      lastLogin: 'Nov 20, 2026',
      status: 'active',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [detailUser, setDetailUser] = useState<SystemUser | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    const storedDoctors = listDoctorAccounts();
    const storedPatients = listPatientAccounts();
    setUsers((current) => {
      const existingEmails = new Set(current.map((user) => user.email.toLowerCase()));
      const additionalUsers = [
        ...storedDoctors.map((account) => ({ account, role: 'doctor' as const })),
        ...storedPatients.map((account) => ({ account, role: 'patient' as const })),
      ]
        .filter(({ account }) => !existingEmails.has(account.email.toLowerCase()))
        .map(({ account, role }) => ({
          id: account.id,
          name: account.name,
          email: account.email,
          role,
          lastLogin: 'No login yet',
          status: 'active' as const,
        }));
      return [...additionalUsers, ...current].map((user) => ({
        ...user,
        status: isAccountSuspended(user.id) ? 'suspended' : 'active',
      }));
    });
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    const user = users.find((item) => item.id === id);
    if (!user) return;
    const suspended = user.status === 'active';
    setStatusError(null);
    try {
      setAccountSuspended(id, suspended);
      setUsers((current) => current.map((item) => item.id === id
        ? { ...item, status: suspended ? 'suspended' : 'active' }
        : item));
    } catch (error) {
      setStatusError(error instanceof Error ? error.message : 'Unable to update account status.');
    }
  };

  const handleAddDoctor = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setIsSubmitting(true);
    try {
      const account = await createDoctorAccount(newUser);
      const createdUser: SystemUser = {
        id: account.id,
        name: account.name,
        email: account.email,
        role: 'doctor',
        lastLogin: 'No login yet',
        status: 'active',
        temporaryPassword: newUser.password,
      };
      setUsers((current) => [createdUser, ...current]);
      setNewUser({ name: '', email: '', password: '' });
      setShowAddModal(false);
      setDetailUser(createdUser);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to create the user.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Users & Role-Based Access Control (RBAC)</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Manage authenticated accounts, assign administrative privileges, and monitor account access logs.
          </p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="text-xs font-bold h-10 px-4"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Doctor
        </Button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search by user name, email, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>

        <span className="text-xs text-[#55666B] font-medium hidden sm:block">
          Total Users: <strong className="text-[#162226]">{users.length}</strong>
        </span>
      </div>

      {statusError && <p role="alert" className="text-sm text-[#C84B4B]">{statusError}</p>}

      {/* Users Table */}
      <div className="bg-white rounded-xl border border-[#DCE4E2] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F8F5] border-b border-[#DCE4E2] text-[#55666B] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">User</th>
                <th className="py-4 px-6">Email Address</th>
                <th className="py-4 px-6">Assigned Role</th>
                <th className="py-4 px-6">Last Login Activity</th>
                <th className="py-4 px-6">Account Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3F1]">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-[#F7F8F5]/60 transition-colors">
                  <td className="py-4 px-6 font-bold text-[#162226]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#E4F3EF] text-[#0D5C63] font-bold text-xs flex items-center justify-center shrink-0">
                        {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[#55666B] font-medium">
                    {user.email}
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-semibold capitalize text-[#162226]">{user.role}</span>
                  </td>
                  <td className="py-4 px-6 text-[#55666B]">
                    {user.lastLogin}
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={user.status === 'active' ? 'success' : 'error'}>
                      {user.status === 'active' ? 'Active' : 'Suspended'}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setDetailUser(user)}
                        className="text-xs font-semibold h-8 px-3"
                      >
                        <Eye className="w-3.5 h-3.5 mr-1" /> Details
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => toggleStatus(user.id)}
                        className="text-xs font-semibold h-8 px-3"
                      >
                        {user.status === 'active' ? 'Suspend' : 'Activate'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full border border-[#DCE4E2] shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Add Doctor User</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#55666B] hover:text-[#162226]" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDoctor} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Full name *</label>
                <Input
                  required
                  value={newUser.name}
                  onChange={(event) => setNewUser((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Dr. Jennifer Wu, MD"
                  className="bg-[#F7F8F5]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Login email *</label>
                <Input
                  required
                  type="email"
                  value={newUser.email}
                  onChange={(event) => setNewUser((current) => ({ ...current, email: event.target.value }))}
                  placeholder="doctor@clinic.com"
                  className="bg-[#F7F8F5]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Temporary password *</label>
                <Input
                  required
                  type="password"
                  minLength={8}
                  value={newUser.password}
                  onChange={(event) => setNewUser((current) => ({ ...current, password: event.target.value }))}
                  className="bg-[#F7F8F5]"
                />
              </div>
              {formError && <p role="alert" className="text-[#C84B4B]">{formError}</p>}
              <div className="pt-2 flex items-center justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating…' : 'Create Doctor'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailUser && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full border border-[#DCE4E2] shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">User Details</h3>
              <button type="button" onClick={() => setDetailUser(null)} className="text-[#55666B] hover:text-[#162226]" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>
            <dl className="grid grid-cols-[100px_1fr] gap-y-3 text-xs">
              <dt className="font-bold text-[#55666B]">Name</dt>
              <dd className="text-[#162226]">{detailUser.name}</dd>
              <dt className="font-bold text-[#55666B]">Email</dt>
              <dd className="text-[#162226] break-all">{detailUser.email}</dd>
              <dt className="font-bold text-[#55666B]">Role</dt>
              <dd className="capitalize text-[#162226]">{detailUser.role}</dd>
              <dt className="font-bold text-[#55666B]">Password</dt>
              <dd className="text-[#162226] break-all">
                {detailUser.temporaryPassword ?? 'Unavailable — passwords are securely hashed'}
              </dd>
              <dt className="font-bold text-[#55666B]">Status</dt>
              <dd className="text-[#162226] capitalize">{detailUser.status}</dd>
            </dl>
            {detailUser.temporaryPassword && (
              <p className="text-xs text-[#55666B]">Share this temporary password securely. It is not stored as readable text.</p>
            )}
            <div className="pt-2 flex justify-end">
              <Button type="button" variant="ghost" onClick={() => setDetailUser(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
