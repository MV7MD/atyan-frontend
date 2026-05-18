import React from 'react';
import { Search, Calendar, Filter, CheckCircle, Edit, XCircle, PlusCircle } from 'lucide-react';

const AuditLogs = () => {
  // بيانات وهمية لمحاكاة سجل الأحداث غير القابل للتعديل
  const logsData = [
    { id: 1, time: 'Today, 10:45 AM', action: 'Verify', target: 'Report: REP-991', user: 'Dr. Khaled Hassan', ip: '192.168.1.45', type: 'success' },
    { id: 2, time: 'Today, 09:12 AM', action: 'Update', target: 'Farmer: F-001', user: 'Admin User', ip: '10.0.0.5', type: 'warning' },
    { id: 3, time: 'Yesterday, 16:30 PM', action: 'Reject', target: 'Report: REP-988', user: 'Dr. Amira Saad', ip: '192.168.1.112', type: 'error' },
    { id: 4, time: 'Yesterday, 14:15 PM', action: 'Create', target: 'Land: LND-00821', user: 'Eng. Nour El-Din', ip: '10.0.0.21', type: 'info' },
    { id: 5, time: 'Yesterday, 11:05 AM', action: 'Update', target: 'Land: LND-00818', user: 'Admin User', ip: '10.0.0.5', type: 'warning' },
    { id: 6, time: '10 Feb 2026, 08:30 AM', action: 'Verify', target: 'Land: LND-00816', user: 'Eng. Youssef Gamal', ip: '192.168.2.14', type: 'success' },
  ];

  // دالة لاختيار الأيقونة واللون بناءً على نوع الحدث
  const getActionStyle = (type, action) => {
    switch (type) {
      case 'success': return <div className="flex items-center text-emerald-600 font-medium"><CheckCircle className="w-4 h-4 mr-2" /> {action}</div>;
      case 'warning': return <div className="flex items-center text-amber-500 font-medium"><Edit className="w-4 h-4 mr-2" /> {action}</div>;
      case 'error': return <div className="flex items-center text-red-500 font-medium"><XCircle className="w-4 h-4 mr-2" /> {action}</div>;
      case 'info': return <div className="flex items-center text-blue-500 font-medium"><PlusCircle className="w-4 h-4 mr-2" /> {action}</div>;
      default: return <span className="text-gray-600">{action}</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Audit Logs</h2>
          <p className="text-sm text-gray-500 mt-1">Chronological record of all system actions</p>
        </div>
        
        <div className="flex space-x-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Calendar className="w-4 h-4 mr-2" /> Date Range
          </button>
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" /> Action Type
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500">
            <tr>
              <th className="px-6 py-4 font-medium">Timestamp</th>
              <th className="px-6 py-4 font-medium">Action</th>
              <th className="px-6 py-4 font-medium">Target</th>
              <th className="px-6 py-4 font-medium">Performed By</th>
              <th className="px-6 py-4 font-medium text-right">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {logsData.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-gray-500">{log.time}</td>
                <td className="px-6 py-4">{getActionStyle(log.type, log.action)}</td>
                <td className="px-6 py-4">
                  <span className="bg-gray-100 text-gray-700 py-1 px-2.5 rounded-md border border-gray-200 text-xs font-medium">
                    {log.target}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-900 font-medium">{log.user}</td>
                <td className="px-6 py-4 text-right text-gray-400 font-mono text-xs">{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default AuditLogs;