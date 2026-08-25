import { requireAuth } from '@/lib/auth-guard';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

export default async function ClientDashboard() {
  const session = await requireAuth();
  const userId = session.user.id;
  const isAdmin = session.user.role === 'ADMIN';
  const isTeam = session.user.role === 'TEAM_MEMBER';

  let projects: Awaited<ReturnType<typeof prisma.project.findMany>> = [];
  let activeProjectsCount = 0;
  let completedProjectsCount = 0;
  let unreadNotificationsCount = 0;

  try {
    // Clients see their own projects; admins/team see all
    const whereClause = isAdmin || isTeam ? {} : { clientId: userId };

    projects = await prisma.project.findMany({
      where: whereClause,
      orderBy: { updatedAt: 'desc' },
      take: 5,
    });

    activeProjectsCount = await prisma.project.count({
      where: {
        ...whereClause,
        status: { in: ['ENQUIRY', 'SCOPING', 'QUOTED', 'IN_PROGRESS', 'QA'] },
      },
    });

    completedProjectsCount = await prisma.project.count({
      where: {
        ...whereClause,
        status: { in: ['DELIVERED', 'SUPPORT'] },
      },
    });

    unreadNotificationsCount = await prisma.notification.count({
      where: { userId, isRead: false },
    });
  } catch {
    // DB might not be seeded yet — show empty state gracefully
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Welcome back, {session.user.name}</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-brand-900">{activeProjectsCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Completed Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-brand-900">{completedProjectsCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Unread Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-brand-900">{unreadNotificationsCount}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row justify-between items-center pb-2 border-b">
          <CardTitle className="text-lg font-semibold text-slate-900">Recent Projects</CardTitle>
          <Link href="/portal/projects" className="text-sm font-medium text-brand-600 hover:text-brand-800">View All</Link>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-200">
            {projects.length === 0 ? (
              <p className="p-6 text-slate-500 text-center">No projects found.</p>
            ) : (
              projects.map(p => (
                <div key={p.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <div>
                    <Link href={`/portal/projects/${p.id}`} className="font-medium text-slate-900 hover:underline">{p.title}</Link>
                    <p className="text-sm text-slate-500">{p.industry || 'No industry specified'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{p.status.replace(/_/g, ' ')}</Badge>
                    <span className="text-xs text-slate-400 hidden sm:inline">{formatDate(p.updatedAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
