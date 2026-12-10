'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowUpRight, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION_EASING } from '@/lib/motion-config';
import { useAuth } from '@/contexts/auth-context';
import { dashboardForRole } from '@/lib/auth';

export function PublicNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, isAuthenticated, isLoading, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 24;
      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Doctors', href: '/doctors' },
    { label: 'Consultations', href: '/consultations' },
    { label: 'Articles', href: '/articles' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  function handleLogout() {
    logout();
    router.replace('/');
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'glass-light border-b border-[#DCE4E2] py-3 shadow-[0_4px_20px_rgba(9,59,64,0.05)]'
          : 'bg-[#F7F8F5]/95 backdrop-blur-sm border-b border-[#DCE4E2]/70 py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Left: MEDORA Identity */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C63] rounded-md"
        >
          <Image src="/images/medora-logo.png" alt="MEDORA — Your Health, Our Priority" width={195} height={47} className="h-9 w-auto" priority />
        </Link>

        {/* Center: Clean Editorial Navigation with Animated Active Underline */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-[13px] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C63] rounded-md ${
                  isActive
                    ? 'text-[#0D5C63] font-semibold'
                    : 'text-[#55666B] font-medium hover:text-[#162226]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: MOTION_EASING.expoOut }}
                    className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[#0D5C63]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Auth + Appointment CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {!isLoading && isAuthenticated && currentUser ? (
            <div className="flex items-center gap-3 text-[13px]">
              <span className="max-w-36 truncate font-medium text-[#55666B]">{currentUser.name}</span>
              <Link href={dashboardForRole(currentUser.role)} className="font-semibold text-[#0D5C63] hover:underline">
                My workspace
              </Link>
              <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 font-medium text-[#55666B] hover:text-[#C84B4B]">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          ) : !isLoading ? (
            <div className="flex items-center gap-1 text-[13px] font-medium text-[#55666B]">
              <Link href="/login" className="px-2.5 py-2 hover:text-[#0D5C63] transition-colors whitespace-nowrap">
                Sign in
              </Link>
              <span className="text-[#CBD5D3] select-none">/</span>
              <Link href="/register" className="px-2.5 py-2 hover:text-[#0D5C63] transition-colors whitespace-nowrap">
                Register
              </Link>
            </div>
          ) : null}
          <Link href={isAuthenticated && currentUser ? dashboardForRole(currentUser.role) : '/patient/book-appointment'}>
            <Button className="bg-[#0D5C63] hover:bg-[#093B40] text-white text-[13px] font-semibold px-4 h-10 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer">
              {isAuthenticated ? 'My workspace' : 'Book Appointment'}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        {/* Mobile/Tablet Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <Link href={isAuthenticated && currentUser ? dashboardForRole(currentUser.role) : '/patient/book-appointment'} className="hidden sm:inline-flex">
            <Button className="bg-[#0D5C63] hover:bg-[#093B40] text-white text-xs font-medium px-3.5 h-10 rounded-lg">
              {isAuthenticated ? 'My workspace' : 'Book Visit'}
            </Button>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-11 h-11 flex items-center justify-center text-[#162226] border border-[#DCE4E2] bg-white rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASING.expoOut }}
            className="lg:hidden bg-white border-b border-[#DCE4E2] overflow-hidden"
          >
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-3 pb-6 space-y-4">
              <div className="divide-y divide-[#EFF3F1]">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[44px] flex items-center justify-between px-2 text-sm ${
                        isActive ? 'text-[#0D5C63] font-semibold' : 'text-[#162226] font-medium'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#55666B]" />
                    </Link>
                  );
                })}
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                {isLoading ? null : isAuthenticated && currentUser ? (
                  <>
                    <Link href={dashboardForRole(currentUser.role)} onClick={() => setMobileMenuOpen(false)} className="flex-1">
                      <Button className="w-full justify-center rounded-lg h-11 bg-[#0D5C63] text-white text-sm font-medium">
                        {currentUser.name} · My workspace
                      </Button>
                    </Link>
                    <Button type="button" variant="outline" onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="flex-1 rounded-lg h-11 text-sm font-medium">
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/patient/book-appointment" onClick={() => setMobileMenuOpen(false)} className="flex-1">
                  <Button variant="outline" className="w-full justify-center rounded-lg h-11 text-sm font-medium border-[#DCE4E2]">
                    Sign in
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="flex-1">
                  <Button variant="outline" className="w-full justify-center rounded-lg h-11 text-sm font-medium border-[#DCE4E2]">
                    Register
                  </Button>
                </Link>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="flex-1">
                  <Button className="w-full justify-center rounded-lg h-11 bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-medium">
                    Book Appointment
                  </Button>
                </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
