
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Edit3, 
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { PSStatus, ProblemStatement } from '../types';
import StatusBadge from '../components/StatusBadge';

const ProblemStatements: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [statements] = useState<ProblemStatement[]>([
    {
      id: 'PS-1042',
      title: 'Smart Campus Waste Management System',
      category: 'Smart Cities',
      status: PSStatus.SUBMITTED,
      lastUpdated: '2023-10-24',
      facultyOwner: 'Dr. Ramesh Kumar',
      spoc: 'Anjali Sharma',
      description: '...'
    },
    {
      id: 'PS-1040',
      title: 'Automated Attendance via Facial Recognition',
      category: 'AI & ML',
      status: PSStatus.DRAFT,
      lastUpdated: '2023-10-23',
      facultyOwner: 'Prof. S. Gupta',
      spoc: 'Rahul Verma',
      description: '...'
    },
    {
      id: 'PS-1035',
      title: 'AI-Powered Student Career Counseling',
      category: 'EduTech',
      status: PSStatus.REVISION_NEEDED,
      lastUpdated: '2023-10-20',
      facultyOwner: 'Dr. Sarah Wilson',
      spoc: 'Karan Mehra',
      description: '...'
    },
    {
      id: 'PS-1030',
      title: 'Energy Efficient Server Cooling System',
      category: 'Infrastructure',
      status: PSStatus.APPROVED,
      lastUpdated: '2023-10-15',
      facultyOwner: 'Dr. Michael Chang',
      spoc: 'Sara Khan',
      description: '...'
    }
  ]);

  const filteredStatements = statements.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Problem Statements</h1>
          <p className="text-slate-500">Manage and prepare innovation statements for your department.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
          <Plus className="w-5 h-5" />
          Add New PS
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50/30">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by ID or Title..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50">
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">PS Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Updated</th>
                <th className="px-6 py-4">Faculty Owner</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStatements.map((ps) => (
                <tr key={ps.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-900">{ps.title}</p>
                    <p className="text-xs text-slate-500">{ps.id}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <span className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold uppercase tracking-tight text-slate-500">
                      {ps.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={ps.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {ps.lastUpdated}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {ps.facultyOwner}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      {(ps.status === PSStatus.DRAFT || ps.status === PSStatus.REVISION_NEEDED) && (
                        <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all" title="Edit">
                          <Edit3 className="w-4 h-4" />
                        </button>
                      )}
                      {ps.status === PSStatus.DRAFT && (
                        <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-50 flex items-center justify-between bg-white">
          <p className="text-sm text-slate-500">Showing 1-4 of 24 statements</p>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 border border-slate-200 rounded-lg bg-blue-50 text-blue-600 font-bold text-sm px-4">
              1
            </button>
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-bold text-sm px-4">
              2
            </button>
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemStatements;
