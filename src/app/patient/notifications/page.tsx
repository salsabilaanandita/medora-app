'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Calendar, Pill, FileText, CheckCircle2 } from 'lucide-react';
import { INITIAL_NOTIFICATIONS } from '@/lib/mock-data';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'appointment': return <Calendar className="w-5 h-5 text-[#0D5C63]" />;
      case 'prescription': return <Pill className="w-5 h-5 text-[#1F7A63]" />;
      case 'record': return <FileText className="w-5 h-5 text-[#1F7A63]" />;
      default: return <Bell className="w-5 h-5 text-[#E5A13A]" />;
    }
  };

  return (
    <div className="space-y-8 font-sans max-w-4xl">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold tracking-[0.15em] text-[#0D5C63] uppercase">
            Clinical Alerts
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#162226]">
            Notifications
          </h1>
          <p className="text-xs sm:text-sm text-[#55666B]">
            Real-time updates regarding your consultation bookings, lab summaries, and pharmacy transmissions.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={markAllAsRead}
          className="h-10 px-5 rounded-xl text-xs font-semibold text-[#0D5C63] hover:bg-[#E4F3EF] cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4 mr-1.5" /> Mark All as Read
        </Button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={`p-6 rounded-xl transition-all flex items-start gap-5 ${
              notif.isRead ? 'bg-white shadow-xs' : 'bg-white shadow-sm ring-1 ring-[#0D5C63]/20'
            }`}
          >
            <div className="w-11 h-11 rounded-xl bg-[#E4F3EF] flex items-center justify-center shrink-0">
              {getIcon(notif.category)}
            </div>

            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#162226]">{notif.title}</h3>
                <span className="text-[11px] text-[#55666B]">{notif.timestamp}</span>
              </div>
              <p className="text-xs text-[#55666B] leading-relaxed">
                {notif.description}
              </p>
              {notif.actionUrl && (
                <Link href={notif.actionUrl} className="text-xs font-bold text-[#0D5C63] hover:underline pt-1 inline-block">
                  View Details →
                </Link>
              )}
            </div>

            {!notif.isRead && (
              <span className="w-2.5 h-2.5 rounded-xl bg-[#0D5C63] shrink-0 mt-1" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
