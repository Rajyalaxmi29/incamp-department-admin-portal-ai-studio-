
import React, { useState } from 'react';
import { 
  FileUp, 
  CheckCircle2, 
  Info, 
  FileText, 
  X,
  UploadCloud,
  ArrowRight
} from 'lucide-react';

const SubmitPS: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Mock success behavior
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Official Submission</h1>
        <p className="text-slate-500 mt-2">Submit your finalized problem statements to the Institution Admin for final review.</p>
      </div>

      {isSubmitted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-start gap-4 animate-in slide-in-from-top duration-300">
          <div className="bg-emerald-100 p-2 rounded-full">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-emerald-900 font-bold">Submission Successful</h3>
            <p className="text-emerald-700 text-sm mt-1">Your problem statements have been sent to the Institution level. You can track the status in the Reviews page.</p>
          </div>
          <button onClick={() => setIsSubmitted(false)} className="ml-auto text-emerald-400 hover:text-emerald-600">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <FileUp className="w-5 h-5 text-blue-600" />
              Upload Final Document
            </h2>
            
            <div 
              className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all duration-300 ${selectedFile ? 'border-blue-300 bg-blue-50/30' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50/50'}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files[0]) setSelectedFile(e.dataTransfer.files[0]);
              }}
            >
              <div className="flex flex-col items-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${selectedFile ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  <UploadCloud className="w-8 h-8" />
                </div>
                {selectedFile ? (
                  <div>
                    <p className="text-slate-900 font-bold">{selectedFile.name}</p>
                    <p className="text-slate-500 text-sm mt-1">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready to submit</p>
                    <button onClick={() => setSelectedFile(null)} className="mt-4 text-rose-600 text-sm font-bold hover:underline">Remove File</button>
                  </div>
                ) : (
                  <>
                    <p className="text-slate-900 font-bold text-lg">Drag & Drop or Click to Upload</p>
                    <p className="text-slate-500 text-sm mt-2">Support PDF, DOCX or ZIP (Max 25MB)</p>
                    <button className="mt-6 bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
                      Browse Files
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Submission Preview</h2>
            <div className="border border-slate-100 rounded-xl overflow-hidden opacity-60 pointer-events-none select-none">
               <div className="bg-slate-50 p-4 border-b border-slate-100">
                  <div className="w-32 h-4 bg-slate-200 rounded"></div>
               </div>
               <div className="p-8 space-y-4">
                  <div className="w-full h-4 bg-slate-100 rounded"></div>
                  <div className="w-5/6 h-4 bg-slate-100 rounded"></div>
                  <div className="w-4/6 h-4 bg-slate-100 rounded"></div>
                  <div className="pt-4 grid grid-cols-2 gap-4">
                     <div className="h-20 bg-slate-50 rounded-lg"></div>
                     <div className="h-20 bg-slate-50 rounded-lg"></div>
                  </div>
               </div>
            </div>
            <p className="text-center text-xs text-slate-400 mt-4 uppercase tracking-widest font-bold">Read-only template preview</p>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-600" />
              Checklist
            </h3>
            <ul className="space-y-3">
              {[
                'All fields in PS form completed',
                'Faculty owner assigned to each PS',
                'Resource requirements specified',
                'Final approval from HOD'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-4 h-4 rounded border border-slate-300 flex items-center justify-center bg-blue-50">
                    <CheckCircle2 className="w-3 h-3 text-blue-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="bg-blue-600 p-8 rounded-2xl shadow-xl shadow-blue-100 text-white">
            <h3 className="text-xl font-bold">Ready to Send?</h3>
            <p className="text-blue-100 text-sm mt-3 leading-relaxed">Ensure all data is accurate. Once submitted, statements enter 'Under Review' and cannot be edited until returned.</p>
            <button 
              onClick={handleSubmit}
              disabled={!selectedFile}
              className="mt-8 w-full bg-white text-blue-600 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:bg-white"
            >
              Submit to Institution
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitPS;
