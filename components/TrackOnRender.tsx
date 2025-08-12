'use client';

import { useEffect } from 'react';
import { logEvent } from '@/lib/tracking';

export function TrackOnRender({ eventType, metadata }: { eventType: string; metadata?: any }) {
  useEffect(() => {
    logEvent(eventType, metadata);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
