import { requireAuth } from '@/lib/auth-guard';
import { signOut } from '@/lib/auth';
import Sidebar from '@/components/portal/sidebar';
import { Bell, LogOut } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAuth();
  
  // Query real notification count with fallback
  let unreadCount = 0;
  try {
    unreadCount = await prisma.notification.count({
      where: { userId: session.user.id, isRead: false }
    });
  } catch {
    // DB might not be seeded yet — gracefully fall back to 0
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <Sidebar role={session.user.role} />
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-brand-900 md:hidden">Portal</h1>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/portal/notifications" className="relative text-slate-500 hover:text-brand-900" aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}>
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-900 font-bold">
                {session.user.name?.[0] || 'U'}
              </div>
              <div className="hidden md:block text-sm">
                <p className="font-medium text-slate-900">{session.user.name}</p>
                <p className="text-xs text-slate-500">{session.user.role}</p>
              </div>
            </div>
            <form action={async () => { 'use server'; await signOut({ redirectTo: '/login' }); }}>
              <button type="submit" className="text-slate-500 hover:text-red-600 transition-colors" aria-label="Sign out">
                <LogOut className="w-5 h-5" />
              </button>
            </form>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
