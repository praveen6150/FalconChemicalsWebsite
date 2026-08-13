import React, { useState } from 'react';
import { X, FileText, Download, ShieldAlert, CheckCircle2, Printer, AlertTriangle, Search } from 'lucide-react';
import { MOCK_SDS_LIST } from '../data/mockData';

interface SDSViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCasNumber?: string;
}

export const SDSViewerModal: React.FC<SDSViewerModalProps> = ({ isOpen, onClose, selectedCasNumber }) => {
  const [searchCas, setSearchCas] = useState(selectedCasNumber || '75-05-8');

  if (!isOpen) return null;

  const currentSds = MOCK_SDS_LIST.find((s) => s.casNumber === searchCas) || MOCK_SDS_LIST[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-slate-100 p-6 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-serif">GHS Safety Data Sheet (SDS)</h2>
              <p className="text-xs text-slate-400">Falcon Chemicals LLC Regulatory Compliance Portal</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SDS Selector Search */}
        <div className="flex items-center space-x-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <Search className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-medium text-slate-400">Select Compound SDS:</span>
          <select
            value={searchCas}
            onChange={(e) => setSearchCas(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-xs font-semibold text-cyan-300 rounded-lg py-1.5 px-3 flex-1"
          >
            {MOCK_SDS_LIST.map((sds) => (
              <option key={sds.id} value={sds.casNumber}>
                {sds.productName} (CAS #{sds.casNumber})
              </option>
            ))}
          </select>
        </div>

        {/* SDS Document Body */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6 font-sans">
          
          {/* Doc Title Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-slate-800 pb-4 gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                SECTION 1: PRODUCT & COMPANY IDENTIFICATION
              </span>
              <h3 className="text-lg font-bold text-white">{currentSds.productName}</h3>
              <p className="text-xs text-slate-400">CAS Number: <strong className="font-mono text-cyan-300">{currentSds.casNumber}</strong></p>
            </div>
            <div className="text-right">
              <span className={`px-3 py-1 rounded text-xs font-extrabold uppercase ${
                currentSds.signalWord === 'DANGER'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}>
                Signal Word: {currentSds.signalWord}
              </span>
              <p className="text-[10px] text-slate-500 mt-1">Revision Date: {currentSds.revisionDate}</p>
            </div>
          </div>

          {/* GHS Pictograms */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              SECTION 2: HAZARD IDENTIFICATION & PICTOGRAMS
            </h4>
            <div className="flex flex-wrap gap-2">
              {currentSds.ghsPictograms.map((pic) => (
                <span
                  key={pic}
                  className="px-3 py-1 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-xs font-bold flex items-center space-x-1"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                  <span>{pic}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Hazard Statements */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Hazard Statements (H-Codes):</h4>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              {currentSds.hazardStatements.map((stmt, idx) => (
                <li key={idx} className="text-slate-300">{stmt}</li>
              ))}
            </ul>
          </div>

          {/* Precautionary Statements */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Precautionary Statements (P-Codes):</h4>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              {currentSds.precautionaryStatements.map((stmt, idx) => (
                <li key={idx}>{stmt}</li>
              ))}
            </ul>
          </div>

          {/* First Aid Measures */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              SECTION 4: FIRST AID MEASURES
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <p className="font-bold text-cyan-400 mb-1">Inhalation:</p>
                <p className="text-slate-300 text-[11px] leading-relaxed">{currentSds.firstAid.inhalation}</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <p className="font-bold text-cyan-400 mb-1">Skin Contact:</p>
                <p className="text-slate-300 text-[11px] leading-relaxed">{currentSds.firstAid.skin}</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <p className="font-bold text-cyan-400 mb-1">Eye Contact:</p>
                <p className="text-slate-300 text-[11px] leading-relaxed">{currentSds.firstAid.eyes}</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <p className="font-bold text-cyan-400 mb-1">Ingestion:</p>
                <p className="text-slate-300 text-[11px] leading-relaxed">{currentSds.firstAid.ingestion}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-4">
          <p className="text-[11px] text-slate-400">
            Falcon Chemicals Emergency Response: <strong>+1 (800) 424-9300 (CHEMTREC)</strong>
          </p>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => alert(`Downloading official PDF SDS for ${currentSds.productName}...`)}
              className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors flex items-center space-x-1.5 shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Official SDS PDF</span>
            </button>
            <button
              onClick={() => window.print()}
              className="px-3 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
