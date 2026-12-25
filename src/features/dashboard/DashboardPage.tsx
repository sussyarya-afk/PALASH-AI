import React from 'react';
import { useAuth } from '../auth/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Users, BookOpen, GraduationCap, AlertTriangle } from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { name: 'Active Students', value: '24', icon: Users, color: 'text-blue-400', bgColor: 'bg-blue-500/15' },
    { name: 'Lessons Created', value: '12', icon: BookOpen, color: 'text-[#E87836]', bgColor: 'bg-[#E87836]/15' },
    { name: 'Outcomes Mastered', value: '8', icon: GraduationCap, color: 'text-emerald-400', bgColor: 'bg-emerald-500/15' },
    { name: 'Needing Support', value: '3', icon: AlertTriangle, color: 'text-amber-400', bgColor: 'bg-amber-500/15' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Good morning, {user?.name.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Here is what&apos;s happening with your students today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="!border-white/10 !bg-[#121214] shadow-none">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-zinc-400">{stat.name}</p>
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="!border-white/10 !bg-[#121214] shadow-none">
          <CardHeader>
            <CardTitle className="!text-white">Recent Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-400">Lesson list will appear here.</p>
          </CardContent>
        </Card>
        <Card className="!border-white/10 !bg-[#121214] shadow-none">
          <CardHeader>
            <CardTitle className="!text-white">Student Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-400">Progress charts will appear here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
