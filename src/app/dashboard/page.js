'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/components/AuthProvider';
import { Loader2 } from 'lucide-react';

function RedirectContent() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.role) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, router]);

  return (
    <div className="min-h-[50vh] flex items-center justify-center gap-2 text-slate-500">
      <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
      <span>Opening your dashboard...</span>
    </div>
  );
}

export default function DashboardRedirectPage() {
  return (
    <ProtectedRoute>
      <RedirectContent />
    </ProtectedRoute>
  );
}
