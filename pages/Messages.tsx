
import React, { useState } from 'react';
import { 
  Search, 
  Send, 
  User, 
  Building2, 
  ChevronLeft, 
  Paperclip,
  MoreVertical,
  MessageSquare
} from 'lucide-react';

const Messages: React.FC = () => {
  const [selectedThread, setSelectedThread] = useState<number | null>(0);
  const [view, setView] = useState<'list' | 'chat'>('list');

  const threads = [
    {
      id: 1,
      psId: 'PS-1042',
      title: 'Smart Campus Waste Management',
      sender: 'Institution Admin',
      lastMessage: 'Regarding the sensor budget...',
      time: '2h ago',
      unread: true,
      messages: [
        { sender: 'Institution Admin', content: 'Hello Dr. Wilson, we noticed the budget for PS-1042 exceeds the department allocation. Could you clarify the sensor maintenance costs?', time: '10:30 AM' },
        { sender: 'You', content: 'Yes, the initial cost includes a 3-year warranty and cloud subscription which reduces long-term maintenance by 40%.', time: '11:15 AM' },
        { sender: 'Institution Admin', content: 'That makes sense. Can you upload the detailed price breakdown to the PS document?', time: '2:15 PM' }
      ]
    },
    {
      id: 2,
      psId: 'PS-1035',
      title: 'AI Student Career Counseling',
      sender: 'Institution Admin',
      lastMessage: 'Revision required for privacy...',
      time: '1d ago',
      unread: false,
      messages: [
        { sender: 'Institution Admin', content: 'Revision required regarding GDPR compliance.', time: 'Yesterday' }
      ]
    }
  ];

  const currentThread = selectedThread !== null ? threads[selectedThread] : null;

  return (
    <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-12rem)] flex bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
      {/* Sidebar Threads - Hidden on mobile when chat is active */}
      <div className={`w-full md:w-80 lg:w-96 border-r border-slate-100 flex flex-col bg-slate-50/30 ${view === 'chat' ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 md:p-6 border-b border-slate-100 bg-white">
          <h1 className="text-lg md:text-xl font-bold text-slate-900">Communication</h1>
          <div className="mt-3 md:mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {threads.map((thread, idx) => (
            <button
              key={thread.id}
              onClick={() => {
                setSelectedThread(idx);
                setView('chat');
              }}
              className={`w-full text-left p-4 md:p-6 border-b border-slate-50 transition-colors flex items-start gap-3 md:gap-4 ${selectedThread === idx ? 'bg-white shadow-sm ring-1 ring-inset ring-slate-100' : 'hover:bg-white/50'}`}
            >
              <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <Building2 className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider truncate mr-2">{thread.psId}</p>
                  <span className="text-[9px] font-medium text-slate-400 whitespace-nowrap">{thread.time}</span>
                </div>
                <h3 className="text-xs md:text-sm font-bold text-slate-900 truncate">{thread.title}</h3>
                <p className="text-[11px] text-slate-500 truncate mt-1">{thread.lastMessage}</p>
              </div>
              {thread.unread && (
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 shrink-0"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Message Area - Hidden on mobile when list is active */}
      <div className={`flex-1 flex flex-col bg-white ${view === 'list' ? 'hidden md:flex' : 'flex'}`}>
        {currentThread ? (
          <>
            <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setView('list')}
                  className="md:hidden p-1.5 -ml-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                  <User className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm md:text-base font-bold text-slate-900 truncate">{currentThread.sender}</h3>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-50">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
              <div className="text-center py-2">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">Timeline Start</span>
              </div>
              
              {currentThread.messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl md:rounded-3xl p-4 md:p-5 ${msg.sender === 'You' ? 'bg-blue-600 text-white rounded-tr-none shadow-sm' : 'bg-slate-50 text-slate-900 rounded-tl-none border border-slate-100'}`}>
                    <p className="text-xs md:text-sm leading-relaxed font-medium">{msg.content}</p>
                    <div className={`flex items-center gap-2 mt-2 ${msg.sender === 'You' ? 'text-blue-200' : 'text-slate-400'}`}>
                       <span className="text-[9px] font-bold uppercase tracking-tighter">{msg.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 md:p-6 border-t border-slate-100 bg-white">
              <div className="relative group">
                <textarea 
                  placeholder="Draft your reply..." 
                  className="w-full pl-5 pr-24 md:pr-32 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 min-h-[50px] max-h-32 transition-all"
                ></textarea>
                <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
                  <button className="p-2 text-slate-400 hover:text-blue-600 rounded-lg transition-all hidden sm:block">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs md:text-sm font-black flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                    <span className="hidden sm:inline">Send</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/20">
             <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-200 flex items-center justify-center mb-4">
               <MessageSquare className="w-8 h-8" />
             </div>
             <h3 className="text-lg font-bold text-slate-900">Select a Conversation</h3>
             <p className="text-sm text-slate-500 max-w-xs mt-2">Pick a statement from the list to view feedback and discuss with the Institution Admin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
