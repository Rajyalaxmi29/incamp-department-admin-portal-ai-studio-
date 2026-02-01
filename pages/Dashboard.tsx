
import React, { useState } from 'react';
import { 
  FileCheck, 
  Send, 
  Clock, 
  CheckCircle, 
  RotateCcw, 
  Timer,
  AlertCircle,
  MessageSquare,
  ArrowRight,
  Plus,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { PSStatus, ProblemStatement } from '../types';
import StatusBadge from '../components/StatusBadge';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [timeLeft] = useState('12d 04h 22m');

  const metrics = [
    { label: 'Statements', value: 24, icon: FileCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Submitted', value: 18, icon: Send, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Pending', value: 8, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Approved', value: 6, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Revision', value: 4, icon: RotateCcw, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Deadline', value: timeLeft, icon: Timer, color: 'text-slate-600', bg: 'bg-slate-100' },
  ];

  const recentPS: ProblemStatement[] = [
    {
      id: 'PS-1042',
      title: 'Smart Campus Waste Management System',
      category: 'Smart Cities',
      status: PSStatus.SUBMITTED,
      lastUpdated: '2 hours ago',
      facultyOwner: 'Dr. Ramesh Kumar',
      spoc: 'Anjali Sharma',
      description: '...'
    },
    {
      id: 'PS-1039',
      title: 'Blockchain Academic Credentials',
      category: 'FinTech',
      status: PSStatus.APPROVED,
      lastUpdated: '1 day ago',
      facultyOwner: 'Prof. Anita Desai',
      spoc: 'Vikas Gupta',
      description: '...'
    },
    {
      id: 'PS-1035',
      title: 'AI Career Counseling',
      category: 'EduTech',
      status: PSStatus.REVISION_NEEDED,
      lastUpdated: '3 days ago',
      facultyOwner: 'Dr. Sarah Wilson',
      spoc: 'Karan Mehra',
      description: '...'
    }
  ];

  const submissionSteps = [
    { label: 'Draft', status: 'completed' },
    { label: 'Review', status: 'current' },
    { label: 'Admin', status: 'upcoming' },
    { label: 'Approved', status: 'upcoming' },
  ];

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">Department Dashboard</h1>
          <p className="text-sm text-slate-500">Welcome back, monitor your innovation pipeline.</p>
        </div>
        <Link 
          to="/problem-statements" 
          className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 shrink-0"
        >
          <Plus className="w-5 h-5" />
          Create New
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white p-4 md:p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`${m.bg} ${m.color} w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center mb-3 md:mb-4`}>
              <m.icon className="w-5 h-5" />
            </div>
            <p className="text-xl md:text-2xl font-black text-slate-900 leading-none">{m.value}</p>
            <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-wider truncate">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          {/* Submission Cycle */}
          <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-base md:text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              Pipeline Progress
            </h2>
            <div className="relative flex items-center justify-between gap-2">
              {submissionSteps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center relative z-10 flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors
                    ${step.status === 'completed' ? 'bg-blue-600 border-blue-600 text-white' : 
                      step.status === 'current' ? 'bg-white border-blue-600 text-blue-600 ring-4 ring-blue-50' : 
                      'bg-white border-slate-200 text-slate-400'}`}>
                    {idx + 1}
                  </div>
                  <p className={`mt-3 text-[10px] md:text-xs font-bold tracking-tight text-center ${step.status === 'current' ? 'text-blue-600' : 'text-slate-500'}`}>
                    {step.label}
                  </p>
                  {idx < submissionSteps.length - 1 && (
                    <div className="absolute top-4 left-[50%] w-full h-[1px] bg-slate-100 -z-10">
                      <div className={`h-full transition-all duration-500 ${step.status === 'completed' ? 'bg-blue-600 w-full' : 'w-0'}`} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Recent PS Table */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-5 md:p-6 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-base md:text-lg font-bold text-slate-900">Recent Statements</h2>
              <Link to="/problem-statements" className="text-xs md:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
                View All
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full text-left min-w-[500px]">
                <thead className="bg-slate-50/50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Statement</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">SPOC</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {recentPS.map((ps) => (
                    <tr key={ps.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-slate-900 truncate max-w-[180px]">{ps.title}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{ps.id} • {ps.category}</p>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={ps.status} />
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600 font-bold">{ps.spoc}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Sidebar Alerts */}
        <div className="space-y-6">
          <section className="bg-white p-5 md:p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-base md:text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" />
              Reminders
            </h2>
            <div className="space-y-4">
              {[
                { type: 'rose', title: 'Overdue Review', desc: 'PS-1035 pending for 48h', icon: Clock },
                { type: 'blue', title: 'New Message', desc: 'Feedback on PS-1042 available', icon: MessageSquare },
                { type: 'amber', title: 'Deadline', desc: 'Cycle ends in 12 days', icon: Timer },
              ].map((alert, i) => (
                <div key={i} className={`flex gap-3 p-3 rounded-xl bg-${alert.type}-50/50 border border-${alert.type}-100`}>
                  <div className={`shrink-0 w-8 h-8 rounded-full bg-${alert.type}-500 flex items-center justify-center text-white`}>
                    <alert.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold text-${alert.type}-900`}>{alert.title}</p>
                    <p className={`text-[10px] text-${alert.type}-700 mt-0.5 truncate`}>{alert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-2xl shadow-xl shadow-blue-100 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-base font-bold">Innovation Guide</h3>
              <p className="text-blue-100 text-[11px] mt-2 leading-relaxed">Review the latest standards for higher approval rates.</p>
              <button className="mt-5 bg-white text-blue-600 px-4 py-2 rounded-xl text-xs font-black shadow-sm hover:bg-blue-50 transition-all flex items-center gap-2 group">
                Open Guide
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
              <Zap className="w-32 h-32 text-white" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
