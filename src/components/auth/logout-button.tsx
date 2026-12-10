'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';

export function LogoutButton({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <button
      type="button"
      onClick={() => {
        logout();
        router.replace('/');
      }}
      className={className}
    >
      {label}
    </button>
  );
}
