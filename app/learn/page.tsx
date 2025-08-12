'use client';

import { useEffect } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Quiz } from '@/components/Quiz';
import { TrackOnRender } from '@/components/TrackOnRender';
import { logEvent } from '@/lib/tracking';

export default function LearnPage() {
  const { user } = useAuth();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const label = target?.getAttribute('data-label') || target?.innerText?.slice(0, 64) || target?.tagName || 'unknown';
      logEvent('click', { label });
    };
    window.addEventListener('click', onClick, { capture: true });
    return () => window.removeEventListener('click', onClick, { capture: true } as any);
  }, []);

  return (
    <div className="container">
      <TrackOnRender eventType="page_view" metadata={{ page: 'learn' }} />
      <h1>Learning Module</h1>

      <section className="card">
        <h2>Text Content</h2>
        <p>
          Learning analytics is the measurement, collection, analysis and reporting of data about learners and
          their contexts, for purposes of understanding and optimizing learning and the environments in which it
          occurs.
        </p>
      </section>

      <section className="card">
        <h2>Video Lesson</h2>
        <VideoPlayer
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          title="Sample Learning Video"
        />
      </section>

      <section className="card">
        <h2>Quick Quiz</h2>
        <Quiz
          quizId="quiz_hello_la"
          question="Which of the following best describes Learning Analytics?"
          options={[
            'Measuring and analyzing data about learners to improve learning',
            'A type of video codec',
            'A programming language',
            'A database engine'
          ]}
          correctIndex={0}
        />
      </section>

      {!user && (
        <p>
          Note: Please <a href="/register">register</a> or <a href="/login">log in</a> so events are associated with your
          account. Anonymous events are also recorded.
        </p>
      )}
    </div>
  );
}
