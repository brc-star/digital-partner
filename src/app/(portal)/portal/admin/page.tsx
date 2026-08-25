import { requireRole } from '@/lib/auth-guard';
import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Users, FolderOpen, MessageSquare, FileText } from 'lucide-react';

export default async function AdminDashboard() {
  await requireRole('ADMIN');

  let stats = {
    totalProjects: 0,
    activeClients: 0,
    pendingEnquiries: 0,
    totalQuotations: 0,
  };

  try {
    const [totalProjects, activeClients, pendingEnquiries, totalQuotations] = await Promise.all([
      prisma.project.count(),
      prisma.user.count({ where: { role: 'CLIENT' } }),
      prisma.contactEnquiry.count({ where: { status: 'NEW' } }),
      prisma.quotation.count(),
    ]);

    stats = { totalProjects, activeClients, pendingEnquiries, totalQuotations };
  } catch {
    // DB might not be seeded — show zeros gracefully
  }

  const statCards = [
    { label: 'Total Projects', value: stats.totalProjects, icon: FolderOpen, href: '/portal/admin/projects' },
    { label: 'Active Clients', value: stats.activeClients, icon: Users, href: '/portal/admin/clients' },
    { label: 'Pending Enquiries', value: stats.pendingEnquiries, icon: MessageSquare, href: '/portal/admin/enquiries' },
    { label: 'Total Quotations', value: stats.totalQuotations, icon: FileText, href: '/portal/quotations' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Admin Dashboard</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <Link key={card.label} href={card.href} className="block group">
            <Card className="group-hover:border-brand-300 transition-colors">
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">{card.label}</CardTitle>
                <card.icon className="w-5 h-5 text-slate-400 group-hover:text-brand-600 transition-colors" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-brand-900">{card.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
