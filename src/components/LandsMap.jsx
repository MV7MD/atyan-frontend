import React from 'react';
import { Search, MapPin, Layers, Maximize2, MousePointer2, Plus, Filter } from 'lucide-react';

const LandsMap = () => {
  // بيانات وهمية لمجموعات الأراضي (Clusters)
  const clusters = [
    { id: 1, name: 'Karnak Fields', farms: 34, area: '1,200 feddans', score: 88, color: 'bg-emerald-500' },
    { id: 2, name: 'Luxor North', farms: 51, area: '2,500 feddans', score: 92, color: 'bg-emerald-400' },
    { id: 3, name: 'Esna District', farms: 28, area: '950 feddans', score: 76, color: 'bg-emerald-600' },
    { id: 4, name: 'Luxor South', farms: 19, area: '680 feddans', score: 85, color: 'bg-emerald-300' },
  ];

  return (
    <div className="h-full flex flex-col space-y-4">
      
      {/* Top Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by region, governorate or land ID..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" /> Filter View
          </button>
        </div>
        <button className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> Register New Land
        </button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
        
        {/* Left Sidebar: Clusters List */}
        <div className="w-full md:w-80 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-50 bg-gray-50/30">
            <h3 className="font-bold text-gray-900 flex items-center">
              <Layers className="w-4 h-4 mr-2 text-emerald-600" /> Farm Clusters
            </h3>
            <p className="text-xs text-gray-500 mt-1">154 active clusters in Luxor</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {clusters.map(cluster => (
              <div key={cluster.id} className="p-3 border border-gray-100 rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 cursor-pointer transition-all group">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-gray-900 text-sm group-hover:text-emerald-700">{cluster.name}</span>
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    {cluster.score}
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500 space-x-3">
                  <span className="flex items-center"><MapPin size={12} className="mr-1"/> {cluster.farms} farms</span>
                  <span className="flex items-center font-medium">{cluster.area}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Map Area */}
        <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm relative overflow-hidden group">
          
          {/* Map Grid Placeholder (Satellite-like feel) */}
          <div className="absolute inset-0 bg-[#f8fafc] flex items-center justify-center">
             {/* الرسمة دي بتحاكي شكل الأراضي المقسمة على الخريطة */}
             <div className="relative w-full h-full opacity-40 grayscale-[0.5]" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
             
             {/* Fake Polygons (تمثيل لشكل الأراضي) */}
             <div className="absolute top-1/4 left-1/3 w-32 h-24 bg-emerald-500/20 border-2 border-emerald-500 rounded-lg flex items-center justify-center transform -rotate-12 cursor-pointer hover:bg-emerald-500/30 transition-all">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-tighter">Karnak-A</span>
             </div>
             <div className="absolute top-1/2 left-1/2 w-40 h-32 bg-emerald-400/20 border-2 border-emerald-400 rounded-lg flex items-center justify-center transform rotate-6 cursor-pointer hover:bg-emerald-400/30 transition-all">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-tighter">Luxor-North-01</span>
             </div>
             <div className="absolute bottom-1/4 left-1/4 w-24 h-36 bg-emerald-600/20 border-2 border-emerald-600 rounded-lg flex items-center justify-center transform -rotate-6 cursor-pointer hover:bg-emerald-600/30 transition-all">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-tighter">Esna-West</span>
             </div>
          </div>

          {/* Map Controls (Floaters) */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <button className="p-2 bg-white rounded-lg shadow-md border border-gray-100 text-gray-600 hover:text-emerald-600">
              <Maximize2 size={18} />
            </button>
            <button className="p-2 bg-white rounded-lg shadow-md border border-gray-100 text-gray-600 hover:text-emerald-600">
              <MousePointer2 size={18} />
            </button>
          </div>

          {/* Map Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-100 min-w-[150px]">
             <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Map Legend</h4>
             <div className="space-y-1.5">
                <div className="flex items-center text-xs text-gray-700">
                  <div className="w-3 h-3 bg-emerald-500 rounded-sm mr-2"></div> High Trust (80+)
                </div>
                <div className="flex items-center text-xs text-gray-700">
                  <div className="w-3 h-3 bg-amber-400 rounded-sm mr-2"></div> Medium Trust (60+)
                </div>
                <div className="flex items-center text-xs text-gray-700">
                  <div className="w-3 h-3 bg-red-400 rounded-sm mr-2"></div> Critical (Under 60)
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LandsMap;