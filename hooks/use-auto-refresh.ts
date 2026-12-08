'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { AUTO_REFRESH_INTERVAL_MS } from '@/constants/refresh';

export function useAutoRefresh() {
  const router = useRouter();

  useEffect(() => {
    function refreshIfVisible() {
      if (document.visibilityState === 'visible') router.refresh();
    }

    const intervalId = window.setInterval(
      refreshIfVisible,
      AUTO_REFRESH_INTERVAL_MS,
    );
    window.addEventListener('focus', refreshIfVisible);
    document.addEventListener('visibilitychange', refreshIfVisible);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', refreshIfVisible);
      document.removeEventListener('visibilitychange', refreshIfVisible);
    };
  }, [router]);
}
