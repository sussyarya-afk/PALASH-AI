import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export function SettingsPage() {
  const { user } = useAuth();
  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-3xl font-bold">Account settings</h1>
      <Card>
        <CardHeader><CardTitle>Teacher profile</CardTitle></CardHeader>
        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div><dt className="text-sm text-slate-500">Name</dt><dd>{user?.name}</dd></div>
            <div><dt className="text-sm text-slate-500">Email</dt><dd className="break-all">{user?.email}</dd></div>
            <div><dt className="text-sm text-slate-500">Lesson language</dt><dd>Santali <span lang="sat-Olck">ᱥᱟᱱᱛᱟᱲᱤ</span></dd></div>
          </dl>
          <p className="mt-5 text-sm text-slate-600">Contact your school administrator for account or sign-in changes.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Device storage</CardTitle></CardHeader>
        <CardContent>
          <Link className="font-medium text-brand-700 underline" to="/offline">Manage downloaded lessons</Link>
        </CardContent>
      </Card>
    </div>
  );
}
