"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, FileText, Bell, Users, FileSignature, MessageSquare, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const clientLinks = [
  { href: '/portal', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/portal/projects', label: 'Projects', icon: FolderKanban },
  { href: '/portal/quotations', label: 'Quotations', icon: FileText },
  { href: '/portal/notifications', label: 'Notifications', icon: Bell },
];

const adminLinks = [
  { href: '/portal/admin', label: 'Admin Dashboard', icon: LayoutDashboard },
  { href: '/portal/admin/projects', label: 'Manage Projects', icon: FolderKanban },
  { href: '/portal/admin/clients', label: 'Manage Clients', icon: Users },
  { href: '/portal/admin/blog', label: 'Blog CMS', icon: FileSignature },
  { href: '/portal/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
];

export default function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow">
        <Menu className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-brand-900 text-slate-300 transition-transform duration-300 md:static md:translate-x-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-brand-800 shrink-0">
          <Link href="/portal" className="text-xl font-bold text-white">BRC STAR</Link>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-8 overflow-y-auto">
          <div>
            <p className="px-2 text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">Client Portal</p>
            <ul className="space-y-1">
              {clientLinks.map(link => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link href={link.href} onClick={() => setIsOpen(false)} className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      active ? "bg-brand-800 text-white" : "hover:bg-brand-800/50 hover:text-white"
                    )}>
                      <link.icon className="w-4 h-4" /> {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {role === 'ADMIN' && (
            <div>
              <p className="px-2 text-xs font-semibold text-accent-500 uppercase tracking-wider mb-2">Admin Area</p>
              <ul className="space-y-1">
                {adminLinks.map(link => {
                  const active = pathname === link.href || pathname.startsWith(link.href + '/');
                  return (
                    <li key={link.href}>
                      <Link href={link.href} onClick={() => setIsOpen(false)} className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        active ? "bg-brand-800 text-accent-400" : "hover:bg-brand-800/50 hover:text-white"
                      )}>
                        <link.icon className="w-4 h-4" /> {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
}
