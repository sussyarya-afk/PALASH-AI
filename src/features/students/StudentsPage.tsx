import React, { useMemo, useState } from 'react';
import { Search, BookOpen, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { getStudentsByTeacher, DEMO_STUDENT_PROGRESS } from '@/data/students';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

export function StudentsPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [grade, setGrade] = useState('');

  const students = useMemo(() => {
    if (!user) return [];
    return getStudentsByTeacher(user.id);
  }, [user]);

  const filteredStudents = useMemo(() => {
    return students.filter(student => 
      student.name.toLowerCase().includes(searchTerm.trim().toLowerCase()) &&
      (!grade || String(student.grade) === grade)
    );
  }, [students, searchTerm, grade]);

  // Aggregate progress for display
  const studentStats = useMemo(() => {
    const stats: Record<string, { mastered: number, needsSupport: number, inProgress: number }> = {};
    
    students.forEach(student => {
      stats[student.id] = { mastered: 0, needsSupport: 0, inProgress: 0 };
    });

    DEMO_STUDENT_PROGRESS.forEach(progress => {
      if (stats[progress.studentId]) {
        if (progress.status === 'mastered') stats[progress.studentId].mastered++;
        else if (progress.status === 'needs_support') stats[progress.studentId].needsSupport++;
        else if (progress.status === 'in_progress') stats[progress.studentId].inProgress++;
      }
    });

    return stats;
  }, [students]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Students</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Sample roster and progress for the demo.</p>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium">
          Grade
          <select className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900"
            value={grade} onChange={event => setGrade(event.target.value)}>
            <option value="">All grades</option>
            {[...new Set(students.map(student => student.grade))].sort((a, b) => a - b).map(value =>
              <option key={value} value={value}>Grade {value}</option>
            )}
          </select>
        </label>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <Input 
          aria-label="Search students by name"
          placeholder="Search students by name..." 
          className="pl-10 max-w-md bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => {
            const stats = studentStats[student.id];
            
            return (
              <Card key={student.id} className="hover:shadow-lg transition-shadow duration-300 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardHeader className="relative pb-4 flex flex-row items-center gap-4 border-b border-slate-100 dark:border-slate-800/60">
                  <Avatar 
                    src={student.avatarUrl} 
                    alt={student.name} 
                    fallback={student.name.charAt(0)}
                    size="lg"
                    className="ring-2 ring-indigo-100 dark:ring-indigo-900/30"
                  />
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
                      {student.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                        Grade {student.grade}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-slate-200 dark:border-slate-700">
                        {student.preferredLanguage.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="relative pt-4">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex flex-col items-center p-2 rounded-xl bg-green-50/50 dark:bg-green-500/5 border border-green-100 dark:border-green-500/10">
                      <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 mb-1" />
                      <span className="text-xl font-bold text-slate-800 dark:text-slate-200">{stats?.mastered || 0}</span>
                      <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider text-center">Mastered</span>
                    </div>
                    <div className="flex flex-col items-center p-2 rounded-xl bg-orange-50/50 dark:bg-orange-500/5 border border-orange-100 dark:border-orange-500/10">
                      <AlertCircle className="w-5 h-5 text-orange-500 dark:text-orange-400 mb-1" />
                      <span className="text-xl font-bold text-slate-800 dark:text-slate-200">{stats?.needsSupport || 0}</span>
                      <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider text-center">Needs Help</span>
                    </div>
                    <div className="flex flex-col items-center p-2 rounded-xl bg-blue-50/50 dark:bg-blue-500/5 border border-blue-100 dark:border-blue-500/10">
                      <TrendingUp className="w-5 h-5 text-blue-500 dark:text-blue-400 mb-1" />
                      <span className="text-xl font-bold text-slate-800 dark:text-slate-200">{stats?.inProgress || 0}</span>
                      <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider text-center">In Progress</span>
                    </div>
                  </div>
                  <details className="mt-4 text-sm">
                    <summary className="cursor-pointer font-medium text-brand-700">View profile</summary>
                    <p className="mt-2">Learning language: Santali</p>
                    <p>{stats.mastered + stats.needsSupport + stats.inProgress} recorded sample outcomes</p>
                  </details>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
            <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">No students found</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
