import React from 'react';
import { useAuth } from '../auth/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Users, BookOpen, GraduationCap, AlertTriangle } from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { name: 'Active Students', value: '24', icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { name: 'Lessons Created', value: '12', icon: BookOpen, color: 'text-brand-600', bgColor: 'bg-brand-100' },
    { name: 'Outcomes Mastered', value: '8', icon: GraduationCap, color: 'text-success-600', bgColor: 'bg-success-100' },
    { name: 'Needing Support', value: '3', icon: AlertTriangle, color: 'text-warning-600', bgColor: 'bg-warning-100' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
          Good morning, {user?.name.split(' ')[0]} 👋
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Here is what's happening with your students today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-neutral-500">{stat.name}</p>
                  <p className="text-2xl font-semibold text-neutral-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-500">Lesson list will appear here.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Student Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-500">Progress charts will appear here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
