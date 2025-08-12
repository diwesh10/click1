import Link from 'next/link';
import { TrackOnRender } from '@/components/TrackOnRender';

export default function HomePage() {
  return (
    <div className="container">
      <TrackOnRender eventType="page_view" metadata={{ page: 'home' }} />
      <h1>Welcome to Learnify</h1>
      <p>
        Learnify is a simple learning site with text, video, and quizzes. We track anonymized clickstream
        events for learning analytics: page views, clicks, video play/pause/seek, and quiz attempts.
      </p>
      <div className="card">
        <h3>Get Started</h3>
        <ol>
          <li>
            <Link href="/register">Create an account</Link> or <Link href="/login">log in</Link>
          </li>
          <li>
            Go to the <Link href="/learn">Learning module</Link>
          </li>
        </ol>
      </div>
    </div>
  );
}
