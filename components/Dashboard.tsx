import React, { useState } from 'react';
import { Search, Server, Database, ShieldCheck, Activity } from 'lucide-react';
import { SAMPLE_DOMAINS } from '../data/industryData';

interface DashboardProps {
  onSearch: (query: string) => void;
  isScanning: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ onSearch, isScanning }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length > 1) {
      setSuggestions(SAMPLE_DOMAINS.filter(d => d.includes(val.toLowerCase())).slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = (q: string = query) => {
    if (q.trim()) {
      onSearch(q);
      setSuggestions([]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pt-20 px-6">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide uppercase mb-4">
            <Server size={14} /> Offline Intelligence System v2.4
        </div>
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Autonomous Company <span className="text-blue-600">Intelligence Agent</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Secure, offline-first analysis of corporate entities. Extract meaningful business intelligence from unstructured sources without external dependencies.
        </p>
      </div>

      <div className="relative max-w-2xl mx-auto mb-16 z-20">
        <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-200"></div>
            <div className="relative bg-white rounded-2xl shadow-xl flex items-center p-2 border border-slate-100">
                <Search className="ml-4 text-slate-400" />
                <input 
                    type="text"
                    disabled={isScanning}
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter company domain (e.g., 12d.co.uk)..."
                    className="w-full p-4 text-lg outline-none text-slate-700 placeholder:text-slate-300 bg-transparent"
                />
                <button 
                    onClick={() => handleSearch()}
                    disabled={isScanning || !query}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isScanning ? 'Processing...' : 'Analyze'}
                </button>
            </div>
            
            {/* Autocomplete Suggestions */}
            {suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50">
                    {suggestions.map((s, i) => (
                        <div 
                            key={i} 
                            onClick={() => { setQuery(s); handleSearch(s); }}
                            className="px-6 py-3 hover:bg-slate-50 cursor-pointer text-slate-600 flex items-center justify-between group/item"
                        >
                            <span>{s}</span>
                            <span className="text-xs text-blue-500 opacity-0 group-hover/item:opacity-100 transition-opacity">Select</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <Database size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Structured Extraction</h3>
            <p className="text-slate-500 text-sm">
                Converts unstructured HTML into JSON profiles including tech stack and contacts.
            </p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center mb-4">
                <Activity size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Knowledge Graph</h3>
            <p className="text-slate-500 text-sm">
                Visualizes complex relationships between people, products, and locations.
            </p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Offline Processing</h3>
            <p className="text-slate-500 text-sm">
                Analyzes local datasets (like topic1_input_record) without external API dependencies.
            </p>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;