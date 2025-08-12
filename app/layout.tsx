import './globals.css';
import Link from 'next/link';
import { ReactNode } from 'react';
import { AuthProvider } from '@/components/providers/AuthProvider';

export const metadata = {
  title: 'Learnify - Interactive Learning',
  description: 'Interactive learning with clickstream analytics',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <header style={{ padding: '12px', borderBottom: '1px solid #eee', display: 'flex', gap: 12 }}>
            <Link href="/">Home</Link>
            <Link href="/learn">Learn</Link>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </header>
          <main style={{ padding: 16, maxWidth: 900, margin: '0 auto' }}>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
