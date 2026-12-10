'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { getStoredDoctors, type Doctor } from '@/lib/mock-data';

export function useCurrentDoctor(): Doctor | null {
  const { currentUser } = useAuth();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (currentUser?.role !== 'doctor') {
      setDoctor(null);
      return;
    }
    setDoctor(getStoredDoctors().find((item) => item.userId === currentUser.id) ?? null);
  }, [currentUser]);

  return doctor;
}
