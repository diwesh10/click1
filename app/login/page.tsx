'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { logEvent } from '@/lib/tracking';
import { TrackOnRender } from '@/components/TrackOnRender';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await logEvent('login', { method: 'password' }, cred.user);
      router.push('/learn');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <TrackOnRender eventType="page_view" metadata={{ page: 'login' }} />
      <h1>Login</h1>
      <form onSubmit={onSubmit} className="card">
        <label className="label">Email</label>
        <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label className="label">Password</label>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        <button className="btn" disabled={loading} type="submit">{loading ? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  );
}
