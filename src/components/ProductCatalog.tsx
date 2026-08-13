import React, { useState } from 'react';
import { Search, Filter, FileText, FlaskConical, Tag, Check, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data/mockData';
import { ChemicalProduct } from '../types';

interface ProductCatalogProps {
  onOpenSdsModal: (casNumber?: string) => void;
  onOpenQuoteModal: (productName?: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onOpenSdsModal, onOpenQuoteModal }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGrade, setSelectedGrade] = useState<string>('All');

  const categories = ['All', 'Solvents', 'Polymers', 'Agrochemicals', 'Reagents', 'Additives', 'Specialty'];
  const grades = ['All', 'HPLC Grade', 'USP Grade', 'Technical', 'Industrial'];

  const filteredProducts = INITIAL_PRODUCTS.filter((prod) => {
    const matchesSearch = 
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.casNumber.includes(searchTerm) ||
      prod.formula.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesGrade = selectedGrade === 'All' || prod.grade === selectedGrade;

    return matchesSearch && matchesCategory && matchesGrade;
  });

  return (
    <section id="catalog" className="bg-slate-950 py-16 border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <FlaskConical className="w-4 h-4" />
              <span>Certified Industrial Chemical Portfolio</span>
            </div>
            <h2 className="text-3xl font-bold text-white font-serif">Specialty Synthetics & Blends</h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Filter by CAS number, purity grade, chemical formula, or application. All compounds accompanied by verified REACH and GHS Safety Data Sheets (SDS).
            </p>
          </div>

          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/80 px-3 py-1.5 rounded-xl self-start md:self-auto">
            {filteredProducts.length} Verified Compounds Found
          </span>
        </div>

        {/* Filter Bar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-4 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Search Field */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by Name, CAS Number (e.g. 75-05-8), Formula (CH₃CN)..."
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-medium"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    Category: {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Grade Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-medium"
              >
                {grades.map((gr) => (
                  <option key={gr} value={gr}>
                    Purity Grade: {gr}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
            <span className="text-slate-500 font-medium">Quick Categories:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/40 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                
                {/* Header: Name & CAS */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2 py-0.5 rounded">
                      CAS #{product.casNumber}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mt-1 font-serif leading-snug">
                      {product.name}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    {product.formula}
                  </span>
                </div>

                {/* Badges row */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800 font-semibold">
                    {product.purity}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    {product.grade}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60">
                    {product.stockStatus}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {product.description}
                </p>

                {/* GHS Hazard Pictograms list */}
                {product.ghsSymbols.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/80">
                    <p className="text-[10px] text-slate-500 font-semibold mb-1 uppercase tracking-wider">
                      GHS Hazard Classifications:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.ghsSymbols.map((symbol) => (
                        <span
                          key={symbol}
                          className="text-[10px] bg-red-950/40 text-red-300 border border-red-800/50 px-1.5 py-0.5 rounded flex items-center space-x-1"
                        >
                          <ShieldAlert className="w-3 h-3 text-red-400" />
                          <span>{symbol}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Applications */}
                <div className="pt-1">
                  <p className="text-[10px] text-slate-500 font-semibold mb-1 uppercase tracking-wider">
                    Key Applications:
                  </p>
                  <div className="flex flex-wrap gap-1 text-[11px] text-slate-300">
                    {product.applications.slice(0, 3).map((app) => (
                      <span key={app} className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800/80">
                        • {app}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onOpenQuoteModal(product.name)}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-md flex items-center justify-center space-x-1"
                >
                  <span>Request Quote</span>
                </button>

                <button
                  onClick={() => onOpenSdsModal(product.casNumber)}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-200 bg-slate-950 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center justify-center space-x-1"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Safety SDS</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
