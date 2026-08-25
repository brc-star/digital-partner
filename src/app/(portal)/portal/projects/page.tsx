import { requireAuth } from '@/lib/auth-guard';
import { prisma } from '@/lib/prisma';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

export default async function ProjectListPage() {
  const session = await requireAuth();
  const isAdmin = session.user.role === 'ADMIN';
  const isTeam = session.user.role === 'TEAM_MEMBER';

  let projects: Awaited<ReturnType<typeof prisma.project.findMany>> = [];

  try {
    const whereClause = isAdmin || isTeam ? {} : { clientId: session.user.id };
    projects = await prisma.project.findMany({
      where: whereClause,
      orderBy: { updatedAt: 'desc' },
    });
  } catch {
    // DB might not be seeded — show empty state gracefully
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Projects</h2>
        {(isAdmin || isTeam) && (
          <Link href="/portal/admin/projects/new" className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 bg-brand-900 text-white hover:bg-brand-800 transition-colors">
            New Project
          </Link>
        )}
      </div>

      {/* Desktop table view */}
      <Card className="hidden md:block">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Project</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Industry</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Updated</th>
                  <th className="px-6 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {projects.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No projects found.</td>
                  </tr>
                ) : (
                  projects.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-slate-900">{p.title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{p.industry || '—'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant="secondary">{p.status.replace(/_/g, ' ')}</Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{formatDate(p.updatedAt)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link href={`/portal/projects/${p.id}`} className="text-brand-600 hover:text-brand-900">View</Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Mobile card view */}
      <div className="md:hidden space-y-4">
        {projects.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-slate-500">No projects found.</CardContent>
          </Card>
        ) : (
          projects.map(p => (
            <Link key={p.id} href={`/portal/projects/${p.id}`} className="block">
              <Card className="hover:border-brand-300 transition-colors">
                <CardContent className="p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-slate-900">{p.title}</h3>
                    <Badge variant="secondary" className="shrink-0 ml-2">{p.status.replace(/_/g, ' ')}</Badge>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>{p.industry || '—'}</span>
                    <span>{formatDate(p.updatedAt)}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
