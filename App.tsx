import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import CompanyCard from './components/CompanyCard';
import { AnalysisStatus, CompanyProfile } from './types';
import { generateCompanyIntelligence } from './services/geminiService';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [profile, setProfile] = useState<CompanyProfile | null>(null);

  const handleSearch = async (domain: string) => {
    setStatus(AnalysisStatus.SCANNING);
    
    // Simulate offline file parsing delay (reading from local disk)
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setStatus(AnalysisStatus.ANALYZING);
    // Call the local intelligence engine
    const data = await generateCompanyIntelligence(domain);
    
    setProfile(data);
    setStatus(AnalysisStatus.COMPLETE);
  };

  const reset = () => {
    setProfile(null);
    setStatus(AnalysisStatus.IDLE);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
        {/* Background ambient mesh */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50 to-slate-50 -z-10"></div>
        
        {/* Nav */}
        <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-slate-800 text-lg cursor-pointer" onClick={reset}>
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        AI
                    </div>
                    <span>CompanyIntel</span>
                </div>
                <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    System Status: <span className="text-emerald-700 font-semibold">Local (Offline)</span>
                </div>
            </div>
        </nav>

        <main className="max-w-7xl mx-auto p-6">
            
            {status === AnalysisStatus.IDLE && (
                <Dashboard onSearch={handleSearch} isScanning={false} />
            )}

            {(status === AnalysisStatus.SCANNING || status === AnalysisStatus.ANALYZING) && (
                <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                    <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-6" />
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">
                        {status === AnalysisStatus.SCANNING ? "Parsing Local Archives..." : "Running Local Inference..."}
                    </h2>
                    <p className="text-slate-500 max-w-md">
                        {status === AnalysisStatus.SCANNING 
                            ? "Reading 'topic1_input_record' and raw HTML files from local storage." 
                            : "Mapping entities to 'sub_industry_classification.csv' using local LLM weights."}
                    </p>
                </div>
            )}

            {status === AnalysisStatus.COMPLETE && profile && (
                <CompanyCard profile={profile} onClose={reset} />
            )}

        </main>
    </div>
  );
};

export default App;