'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '@/components/AuthProvider';
import toast from 'react-hot-toast';
import { Loader2, LogIn } from 'lucide-react';

function LoginForm() {
  const { login, googleLogin } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get('redirect');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const goAfterLogin = (user) => {
    if (redirectParam && redirectParam.startsWith('/')) {
      router.replace(redirectParam);
    } else {
      router.replace(`/dashboard/${user.role}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
      goAfterLogin(user);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSuccess = async (res) => {
    try {
      const user = await googleLogin(res.credential);
      toast.success(`Signed in with Google as ${user.name}`);
      goAfterLogin(user);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div className="text-center">
          <img src="/images/logo.png" alt="Phudu" className="w-10 h-10 mx-auto mb-3" />
          <h1 className="text-2xl font-extrabold text-slate-900">Sign in to Phudu</h1>
          <p className="text-sm text-slate-500 mt-1">Access your appointments and role dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
            Log In
          </button>
        </form>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-200" />
          <span className="flex-shrink mx-3 text-xs text-slate-400 font-medium">OR</span>
          <div className="flex-grow border-t border-slate-200" />
        </div>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => toast.error('Google sign-in failed. Check Google Client ID configuration.')}
          />
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2">
          <p className="text-xs font-bold text-slate-600">Demo Quick-Fill (after running seed):</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => fillDemo('patient@phudu.com', 'Patient123!')} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 font-semibold hover:border-blue-500 cursor-pointer">
              Patient
            </button>
            <button type="button" onClick={() => fillDemo('doctor@phudu.com', 'Doctor123!')} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 font-semibold hover:border-blue-500 cursor-pointer">
              Doctor
            </button>
            <button type="button" onClick={() => fillDemo('admin@phudu.com', 'Admin123!')} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 font-semibold hover:border-blue-500 cursor-pointer">
              Admin
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-blue-600 font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading login...</div>}>
      <LoginForm />
    </Suspense>
  );
}
