import React from 'react';
import { Search, Filter, Download, FlaskConical, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const LabReports = () => {
  // بيانات وهمية لمحاكاة تقارير تحاليل التربة
  const reportsData = [
    { id: 'REP-992', landId: 'LND-00821', farmer: 'Ahmed Al-Sayed', date: 'Today', npk: { n: 'H', p: 'N', k: 'N' }, status: 'Pending', impact: 2 },
    { id: 'REP-991', landId: 'LND-00820', farmer: 'Fatima Mostafa', date: 'Yesterday', npk: { n: 'L', p: 'L', k: 'N' }, status: 'Reviewed', impact: -5 },
    { id: 'REP-990', landId: 'LND-00819', farmer: 'Mohamed Khalil', date: '10 Feb 2026', npk: { n: 'N', p: 'N', k: 'H' }, status: 'Reviewed', impact: 1 },
    { id: 'REP-989', landId: 'LND-00818', farmer: 'Nadia Hassan', date: '08 Feb 2026', npk: { n: 'N', p: 'N', k: 'N' }, status: 'Pending', impact: 0 },
    { id: 'REP-988', landId: 'LND-00817', farmer: 'Omar El-Rashid', date: '05 Feb 2026', npk: { n: 'L', p: 'H', k: 'L' }, status: 'Failed', impact: -10 },
  ];

  // دالة صغيرة عشان تدي لون لكل حرف في تحليل التربة
  const getNpkBadge = (val) => {
    switch (val) {
      case 'H': return <span className="inline-flex w-5 h-5 items-center justify-center rounded bg-amber-100 text-amber-700 text-[10px] font-bold mx-0.5">H</span>;
      case 'N': return <span className="inline-flex w-5 h-5 items-center justify-center rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold mx-0.5">N</span>;
      case 'L': return <span className="inline-flex w-5 h-5 items-center justify-center rounded bg-red-100 text-red-700 text-[10px] font-bold mx-0.5">L</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <h2 className="text-2xl font-bold text-gray-900">Lab Reports</h2>
            <span className="bg-amber-100 text-amber-700 py-0.5 px-2.5 rounded-full text-xs font-bold border border-amber-200">
              7 Pending
            </span>
          </div>
          <p className="text-sm text-gray-500">Review soil and crop analysis reports</p>
        </div>
        
        <div className="flex space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search reports..." 
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:border-emerald-500"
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

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500">
            <tr>
              <th className="px-6 py-4 font-medium">Report ID</th>
              <th className="px-6 py-4 font-medium">Land ID</th>
              <th className="px-6 py-4 font-medium">Farmer</th>
              <th className="px-6 py-4 font-medium">Test Date</th>
              <th className="px-6 py-4 font-medium text-center">N / P / K</th>
              <th className="px-6 py-4 font-medium text-center">Status</th>
              <th className="px-6 py-4 font-medium text-right">Trust Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {reportsData.map((report) => (
              <tr key={report.id} className="hover:bg-gray-50/50 transition-colors">
                
                <td className="px-6 py-4 font-medium text-amber-600 flex items-center">
                  <FlaskConical className="w-4 h-4 mr-2" /> {report.id}
                </td>
                
                <td className="px-6 py-4 font-medium text-gray-900">{report.landId}</td>
                <td className="px-6 py-4">{report.farmer}</td>
                <td className="px-6 py-4">{report.date}</td>
                
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center text-gray-400 text-xs">
                    {getNpkBadge(report.npk.n)} / {getNpkBadge(report.npk.p)} / {getNpkBadge(report.npk.k)}
                  </div>
                </td>

                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border
                    ${report.status === 'Reviewed' ? 'text-emerald-700 border-emerald-200 bg-emerald-50' : 
                      report.status === 'Pending' ? 'text-amber-700 border-amber-200 bg-amber-50' : 
                      'text-red-700 border-red-200 bg-red-50'}`}>
                    {report.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-right font-bold">
                  <div className={`flex items-center justify-end ${
                    report.impact > 0 ? 'text-emerald-600' : report.impact < 0 ? 'text-red-500' : 'text-gray-400'
                  }`}>
                    {report.impact > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : report.impact < 0 ? <TrendingDown className="w-3 h-3 mr-1" /> : <Minus className="w-3 h-3 mr-1" />}
                    {report.impact > 0 ? `+${report.impact}` : report.impact}
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default LabReports;