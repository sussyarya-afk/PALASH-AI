import React from 'react';
import { TrendingUp, Award, BarChart3 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export function ProgressPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Progress & Reports</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Sample assessment results for the demo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-indigo-100">Class Average</h3>
              <div className="p-2 bg-white/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold">78%</div>
            <p className="text-indigo-100 text-sm mt-1">+5% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-emerald-100">Mastered Outcomes</h3>
              <div className="p-2 bg-white/20 rounded-lg">
                <Award className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold">142</div>
            <p className="text-emerald-100 text-sm mt-1">Across 12 students</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-400 to-pink-500 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-orange-100">Interventions Needed</h3>
              <div className="p-2 bg-white/20 rounded-lg">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold">8</div>
            <p className="text-orange-100 text-sm mt-1">Students requiring support</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Assessments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                    {i}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white">Numeracy Quiz - Addition</h4>
                    <p className="text-sm text-slate-500">Grade 2 • Taken 2 days ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-700 dark:text-slate-300">85% Avg</div>
                  <div className="text-xs text-slate-500">24/25 Completed</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
