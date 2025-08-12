'use client';

import { useRef } from 'react';
import { logEvent } from '@/lib/tracking';

export function VideoPlayer({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  const onPlay = () => logEvent('video_play', { title, currentTime: ref.current?.currentTime ?? 0 });
  const onPause = () => logEvent('video_pause', { title, currentTime: ref.current?.currentTime ?? 0 });
  const onSeeked = () => logEvent('video_seeked', { title, currentTime: ref.current?.currentTime ?? 0 });
  const onEnded = () => logEvent('video_ended', { title, duration: ref.current?.duration ?? 0 });

  return (
    <div>
      <video
        ref={ref}
        width={800}
        controls
        src={src}
        onPlay={onPlay}
        onPause={onPause}
        onSeeked={onSeeked}
        onEnded={onEnded}
        style={{ width: '100%', maxWidth: 800, borderRadius: 8, border: '1px solid #e5e7eb' }}
      />
      <p style={{ color: '#6b7280' }}>{title}</p>
    </div>
  );
}
