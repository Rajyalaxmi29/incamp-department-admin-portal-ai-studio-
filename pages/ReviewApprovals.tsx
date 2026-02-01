
import React from 'react';
import { PSStatus } from '../types';
import StatusBadge from '../components/StatusBadge';
import { 
  ClipboardCheck, 
  Search, 
  Filter, 
  ExternalLink,
  MessageCircle,
  Clock,
  CheckCircle,
  RotateCcw
} from 'lucide-react';

const ReviewApprovals: React.FC = () => {
  const reviews = [
    {
      id: 'PS-1042',
      title: 'Smart Campus Waste Management System',
      category: 'Smart Cities',
      status: PSStatus.UNDER_REVIEW,
      submittedDate: '24 Oct, 2023',
      spoc: 'Anjali Sharma',
      institutionFeedback: 'Reviewing the budget section for sensor maintenance.'
    },
    {
      id: 'PS-1039',
      title: 'Blockchain-based Academic Credentialing',
      category: 'FinTech',
      status: PSStatus.APPROVED,
      submittedDate: '22 Oct, 2023',
      spoc: 'Vikas Gupta',
      institutionFeedback: 'Excellent proposal. Approved for the pilot phase.'
    },
    {
      id: 'PS-1035',
      title: 'AI-Powered Student Career Counseling',
      category: 'EduTech',
      status: PSStatus.REVISION_NEEDED,
      submittedDate: '20 Oct, 2023',
      spoc: 'Karan Mehra',
      institutionFeedback: 'Needs more detail on data privacy compliance.'
    }
  ];

  const stats = [
    { label: 'Pending Review', value: 8, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Approved', value: 6, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Returned', value: 4, icon: RotateCcw, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 text-center md:text-left">Reviews & Approvals</h1>
          <p className="text-slate-500">Track the progress of your submitted innovation statements.</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-white p-3 md:px-6 md:py-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-[10px] uppercase font-bold text-slate-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-4 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Filter by ID..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <button className="p-2 text-slate-500 hover:bg-white border border-transparent hover:border-slate-200 rounded-xl transition-all">
                  <Filter className="w-5 h-5" />
                </button>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                   <tr>
                     <th className="px-6 py-4 whitespace-nowrap">Statement Details</th>
                     <th className="px-6 py-4 whitespace-nowrap">Submitted</th>
                     <th className="px-6 py-4 whitespace-nowrap">Status</th>
                     <th className="px-6 py-4 whitespace-nowrap">Institution Feedback</th>
                     <th className="px-6 py-4 text-right">Action</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50">
                    {reviews.map(rev => (
                      <tr key={rev.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900 line-clamp-1">{rev.title}</p>
                          <p className="text-xs text-slate-500">{rev.id} • {rev.spoc}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">{rev.submittedDate}</td>
                        <td className="px-6 py-4"><StatusBadge status={rev.status} /></td>
                        <td className="px-6 py-4">
                           <p className="text-xs text-slate-600 line-clamp-2 italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                             "{rev.institutionFeedback}"
                           </p>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex items-center justify-end gap-2">
                             <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="View Details">
                               <ExternalLink className="w-4 h-4" />
                             </button>
                             <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors" title="Message Admin">
                               <MessageCircle className="w-4 h-4" />
                             </button>
                           </div>
                        </td>
                      </tr>
                    ))}
                 </tbody>
               </table>
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
             <h3 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
               <ClipboardCheck className="w-5 h-5 text-blue-600" />
               Current Deadline
             </h3>
             <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-center">
               <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Institution Phase 1</p>
               <p className="text-3xl font-black text-blue-900 mt-2 tracking-tight">12 Days</p>
               <p className="text-xs text-blue-700 font-medium mt-1">to respond to revisions</p>
             </div>
           </section>

           <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
             <h3 className="text-slate-900 font-bold mb-4">Quick Links</h3>
             <div className="space-y-2">
               {['Revision Guidelines', 'Policy Document', 'Archive 2022'].map(link => (
                 <a key={link} href="#" className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors group">
                   <span className="text-sm text-slate-600 font-medium">{link}</span>
                   <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-blue-500" />
                 </a>
               ))}
             </div>
           </section>
        </div>
      </div>
    </div>
  );
};

export default ReviewApprovals;
