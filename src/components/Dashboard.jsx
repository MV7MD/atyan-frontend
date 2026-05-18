import React from 'react';
import { Layers, TrendingUp, FlaskConical, Users, Map as MapIcon, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Luxor Governorate • Season 2026 • Last updated: Today, 10:30 AM</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            Filter
          </button>
          <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><Layers size={20} /></div>
            <span className="text-sm font-medium text-emerald-600 flex items-center"><TrendingUp size={14} className="mr-1"/> +12.4%</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mt-4">2,847</h3>
          <p className="text-sm text-gray-500 mt-1 font-medium">Total Registered Lands</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><TrendingUp size={20} /></div>
            <span className="text-sm font-medium text-emerald-600 flex items-center"><TrendingUp size={14} className="mr-1"/> +3.1%</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mt-4">84.2</h3>
          <p className="text-sm text-gray-500 mt-1 font-medium">Average Trust Score</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><FlaskConical size={20} /></div>
            <span className="text-sm font-medium text-red-500 flex items-center"><TrendingUp size={14} className="mr-1 rotate-180"/> -8.6%</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mt-4">143</h3>
          <p className="text-sm text-gray-500 mt-1 font-medium">Pending Lab Reports</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Users size={20} /></div>
            <span className="text-sm font-medium text-emerald-600 flex items-center"><TrendingUp size={14} className="mr-1"/> +6.7%</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mt-4">1,294</h3>
          <p className="text-sm text-gray-500 mt-1 font-medium">Total Farmers</p>
        </div>
      </div>

      {/* Map & Recent Visits Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Map Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 flex items-center"><MapIcon size={18} className="mr-2 text-emerald-600"/> Lands Map — Luxor</h3>
            <span className="text-sm text-emerald-600 font-medium cursor-pointer">Full Map</span>
          </div>
          <div className="flex-1 bg-emerald-50/50 rounded-lg border border-emerald-100 flex items-center justify-center min-h-[300px]">
            {/* هنستبدل ده بخريطة حقيقية في المرحلة 5 */}
            <div className="text-center">
              <MapIcon size={48} className="mx-auto text-emerald-300 mb-3" />
              <p className="text-emerald-700 font-medium">Interactive GIS Map Area</p>
              <p className="text-sm text-emerald-600/70">154 active clusters loaded</p>
            </div>
          </div>
        </div>

        {/* Recent Visits */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900">Recent Advisor Visits</h3>
            <span className="text-sm text-emerald-600 font-medium cursor-pointer">View All</span>
          </div>
          
          <div className="space-y-4">
            {/* Visit 1 */}
            <div className="p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
               <div className="flex justify-between">
                 <div className="flex items-center space-x-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">KH</div>
                   <div>
                     <p className="font-semibold text-sm text-gray-900">Dr. Khaled Hassan</p>
                     <p className="text-xs text-gray-500">Inspected 3 lands in Luxor North</p>
                   </div>
                 </div>
               </div>
               <div className="mt-3 flex items-center text-xs font-medium text-emerald-600">
                 <CheckCircle size={14} className="mr-1"/> Completed Today, 09:14 AM
               </div>
            </div>

            {/* Visit 2 */}
            <div className="p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
               <div className="flex justify-between">
                 <div className="flex items-center space-x-3">
                   <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">NE</div>
                   <div>
                     <p className="font-semibold text-sm text-gray-900">Eng. Nour El-Din</p>
                     <p className="text-xs text-gray-500">Inspecting Karnak Fields</p>
                   </div>
                 </div>
               </div>
               <div className="mt-3 flex items-center text-xs font-medium text-blue-600">
                 <Clock size={14} className="mr-1"/> In Progress...
               </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;