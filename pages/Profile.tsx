
import React, { useContext } from 'react';
import { 
  Building2, 
  Mail, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Edit, 
  Lock, 
  LogOut,
  Settings,
  // Added ChevronRight to imports
  ChevronRight
} from 'lucide-react';
import { AuthContext } from '../App';

const Profile: React.FC = () => {
  const auth = useContext(AuthContext);
  const user = auth?.user;

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="relative bg-white p-8 rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Profile Header Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600 to-indigo-700 opacity-10"></div>
        
        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 pt-8">
           <div className="w-32 h-32 rounded-3xl bg-white p-1 border border-slate-200 shadow-lg">
             <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center text-blue-700 text-4xl font-black">
                {user.name.charAt(0)}
             </div>
           </div>
           <div className="flex-1 text-center md:text-left mb-2">
             <h1 className="text-3xl font-bold text-slate-900">{user.name}</h1>
             <p className="text-blue-600 font-bold flex items-center justify-center md:justify-start gap-2 mt-1">
               <ShieldCheck className="w-4 h-4" />
               {user.role}
             </p>
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4 text-sm text-slate-500">
               <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Block A, Room 402</span>
               <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> +91 98765-43210</span>
             </div>
           </div>
           <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all mb-2">
             <Edit className="w-4 h-4" />
             Edit Profile
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Account Details */}
        <div className="space-y-8">
           <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
             <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
               <Settings className="w-5 h-5 text-blue-600" />
               Account Information
             </h3>
             <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Address</label>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">{user.email}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Faculty ID</label>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <ShieldCheck className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">{user.facultyId}</span>
                  </div>
                </div>
             </div>
           </section>

           <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
             <h3 className="text-lg font-bold text-slate-900 mb-6">Security</h3>
             <div className="space-y-3">
               <button className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors group">
                 <div className="flex items-center gap-3">
                   <Lock className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
                   <span className="text-sm font-bold text-slate-700">Change Password</span>
                 </div>
                 <ChevronRight className="w-4 h-4 text-slate-300" />
               </button>
               <button onClick={() => auth?.logout()} className="w-full flex items-center justify-between p-4 rounded-2xl border border-rose-50 hover:bg-rose-50 transition-colors group">
                 <div className="flex items-center gap-3 text-rose-600">
                   <LogOut className="w-5 h-5" />
                   <span className="text-sm font-bold">Logout Session</span>
                 </div>
                 <ChevronRight className="w-4 h-4 text-rose-300" />
               </button>
             </div>
           </section>
        </div>

        {/* Department Info */}
        <div className="space-y-8">
           <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-full">
             <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
               <Building2 className="w-5 h-5 text-blue-600" />
               Department Details
             </h3>
             <div className="space-y-8">
               <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Institution</h4>
                  <p className="text-lg font-bold text-slate-900">{user.institution}</p>
               </div>
               
               <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Department</label>
                    <p className="text-sm font-bold text-slate-700">{user.department}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Head of Department (HOD)</label>
                    <p className="text-sm font-bold text-slate-700">Dr. Alan Turing</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Innovation Lab</label>
                    <p className="text-sm font-bold text-slate-700">Room 102-B, CSE Block</p>
                  </div>
               </div>

               <div className="pt-6 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                     Activity Summary
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-2xl font-black text-slate-900">24</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Total PS Submitted</p>
                     </div>
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-2xl font-black text-slate-900">06</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Approved This Term</p>
                     </div>
                  </div>
               </div>
             </div>
           </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
