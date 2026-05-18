import React from 'react';
import { Search, Filter, Download, MoreVertical, ChevronRight } from 'lucide-react';

const Farmers = () => {
  // بيانات وهمية (Mock Data) عشان نجرب بيها شكل الجدول
  const farmersData = [
    { id: 'F-001', name: 'Ahmed Al-Sayed', location: 'Karnak Fields', lands: 3, trustScore: 91, status: 'Active', joined: '12 Oct 2025' },
    { id: 'F-002', name: 'Fatima Mostafa', location: 'Luxor North', lands: 1, trustScore: 67, status: 'Pending', joined: '05 Nov 2025' },
    { id: 'F-003', name: 'Mohamed Khalil', location: 'Esna District', lands: 4, trustScore: 88, status: 'Active', joined: '22 Sep 2025' },
    { id: 'F-004', name: 'Nadia Hassan', location: 'Qena Sector', lands: 2, trustScore: 95, status: 'Active', joined: '15 Aug 2025' },
    { id: 'F-005', name: 'Omar El-Rashid', location: 'Luxor South', lands: 5, trustScore: 54, status: 'Inactive', joined: '30 Jul 2025' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Registered Farmers</h2>
          <p className="text-sm text-gray-500 mt-1">Manage and verify farmer profiles in Luxor Governorate</p>
        </div>
        
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search farmers..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Download className="w-4 h-4 mr-2" /> Export
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Farmer</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium text-center">Lands</th>
                <th className="px-6 py-4 font-medium text-center">Trust Score</th>
                <th className="px-6 py-4 font-medium text-center">Status</th>
                <th className="px-6 py-4 font-medium">Joined</th>
                <th className="px-6 py-4 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {farmersData.map((farmer) => (
                <tr key={farmer.id} className="hover:bg-gray-50/50 transition-colors">
                  
                  {/* Avatar & Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mr-3">
                        {farmer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{farmer.name}</p>
                        <p className="text-xs text-gray-500">{farmer.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Location */}
                  <td className="px-6 py-4 text-gray-600">
                    {farmer.location}
                  </td>

                  {/* Lands Count */}
                  <td className="px-6 py-4 text-center font-medium text-gray-900">
                    {farmer.lands}
                  </td>

                  {/* Trust Score */}
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border
                      ${farmer.trustScore >= 80 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                        farmer.trustScore >= 60 ? 'bg-amber-50 text-amber-700 border-amber-100' : 
                        'bg-red-50 text-red-700 border-red-100'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 
                        ${farmer.trustScore >= 80 ? 'bg-emerald-500' : 
                          farmer.trustScore >= 60 ? 'bg-amber-500' : 
                          'bg-red-500'}`}></span>
                      {farmer.trustScore}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border
                      ${farmer.status === 'Active' ? 'text-emerald-700 border-emerald-200 bg-emerald-50/50' : 
                        farmer.status === 'Pending' ? 'text-amber-700 border-amber-200 bg-amber-50/50' : 
                        'text-gray-600 border-gray-200 bg-gray-50'}`}>
                      {farmer.status}
                    </span>
                  </td>

                  {/* Joined Date */}
                  <td className="px-6 py-4 text-gray-500 text-xs">
                    {farmer.joined}
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-emerald-600 transition-colors">
                      <ChevronRight className="w-5 h-5 ml-auto" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Farmers;