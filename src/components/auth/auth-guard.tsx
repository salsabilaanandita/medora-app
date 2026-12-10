'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { dashboardForRole, type UserRole } from '@/lib/auth';
import { useAuth } from '@/contexts/auth-context';

function AuthLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F8F5] text-sm text-[#55666B]" role="status">
      Checking your MEDORA session…
    </div>
  );
}

export function AuthGuard({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { currentUser, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (!currentUser) router.replace('/login');
    else if (currentUser.role !== role) router.replace(dashboardForRole(currentUser.role));
  }, [currentUser, isLoading, role, router]);

  const isAuthorized = !isLoading && currentUser?.role === role;

  return (
    <>
      {!isAuthorized && <AuthLoading />}
      <div
        className={isAuthorized ? 'contents' : 'hidden'}
        aria-hidden={!isAuthorized}
        inert={!isAuthorized}
      >
        {children}
      </div>
    </>
  );
}

export function AuthPageGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { currentUser, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated && currentUser) {
      router.replace(dashboardForRole(currentUser.role));
    }
  }, [currentUser, isAuthenticated, isLoading, router]);

  const canShowPage = !isLoading && !isAuthenticated;

  return (
    <>
      {!canShowPage && <AuthLoading />}
      <div
        className={canShowPage ? 'contents' : 'hidden'}
        aria-hidden={!canShowPage}
        inert={!canShowPage}
      >
        {children}
      </div>
    </>
  );
}
