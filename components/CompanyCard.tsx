import React from 'react';
import { CompanyProfile } from '../types';
import { Building2, Globe, MapPin, Users, Cpu, Phone, Mail, HardDrive } from 'lucide-react';
import KnowledgeGraph from './KnowledgeGraph';

interface CompanyCardProps {
  profile: CompanyProfile;
  onClose: () => void;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ profile, onClose }) => {
  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
                        {profile.name.substring(0,2).toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">{profile.name}</h1>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                             <Globe size={14} /> {profile.domain}
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-4 md:mt-0 flex gap-2">
                 <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold border border-emerald-200 flex items-center gap-1">
                    Match Confidence: {profile.confidenceScore}%
                 </span>
                 <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 flex items-center gap-1">
                    <HardDrive size={10} /> Local Model
                 </span>
            </div>
        </div>
        <p className="text-slate-600 leading-relaxed max-w-4xl text-lg">
            {profile.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Industry Classification (Output Dataset Logic) */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Building2 className="text-violet-500" />
                    <h2 className="text-xl font-bold text-slate-800">Industry Classification</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-violet-50 rounded-xl border border-violet-100">
                        <p className="text-xs text-violet-500 font-semibold uppercase">Sub Industry</p>
                        <p className="text-lg font-bold text-violet-900">{profile.industry.sub_industry}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs text-slate-500 font-semibold uppercase">Sector</p>
                        <p className="text-lg font-bold text-slate-900">{profile.industry.sector}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs text-slate-500 font-semibold uppercase">SIC Code</p>
                        <p className="text-lg font-bold text-slate-900 font-mono">{profile.industry.sic_code}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs text-slate-500 font-semibold uppercase">Description</p>
                        <p className="text-md text-slate-700">{profile.industry.sic_description}</p>
                    </div>
                </div>
            </div>

             {/* Knowledge Graph Visualization */}
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Users className="text-blue-500" />
                        <h2 className="text-xl font-bold text-slate-800">Knowledge Graph</h2>
                    </div>
                    <span className="text-xs text-slate-400">Interactive Visualization</span>
                </div>
                <KnowledgeGraph data={profile} />
            </div>

            {/* Tech Stack */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                 <div className="flex items-center gap-2 mb-4">
                    <Cpu className="text-emerald-500" />
                    <h2 className="text-xl font-bold text-slate-800">Technology Signals</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                    {profile.techStack.map((tech, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors cursor-default border border-slate-200">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

        </div>

        {/* Right Column - Key Info */}
        <div className="space-y-6">
            
            {/* Contact Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Contact Details</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-slate-600">
                        <Mail size={18} />
                        <span className="text-sm">{profile.contact.email || "Not Available"}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                        <Phone size={18} />
                        <span className="text-sm">{profile.contact.phone || "Not Available"}</span>
                    </div>
                     <div className="flex items-start gap-3 text-slate-600">
                        <MapPin size={18} className="mt-1" />
                        <span className="text-sm">{profile.contact.address || "HQ Not Found"}</span>
                    </div>
                </div>
            </div>

            {/* Key People */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                 <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Key People</h3>
                 <div className="space-y-4">
                    {profile.keyPeople.map((p, i) => (
                        <div key={i} className="flex items-center gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                            <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">
                                {p.name.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">{p.name}</p>
                                <p className="text-xs text-slate-500">{p.role}</p>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>

             {/* Locations */}
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                 <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Locations</h3>
                 <div className="flex flex-wrap gap-2">
                    {profile.locations.map((loc, i) => (
                         <span key={i} className="flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 rounded border border-amber-100 text-xs">
                            <MapPin size={10} /> {loc}
                        </span>
                    ))}
                 </div>
            </div>

            <button 
                onClick={onClose}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-xl transition-colors"
            >
                Back to Search
            </button>

        </div>
      </div>
    </div>
  );
};

export default CompanyCard;