import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Farmers from './components/Farmers';
import LabReports from './components/LabReports';
import AuditLogs from './components/AuditLogs';
import Settings from './components/Settings';
import LandsMap from './components/LandsMap';

function App() {
  // هنا بنحفظ اسم الشاشة الحالية (الديفولت هو Dashboard)
  const [currentScreen, setCurrentScreen] = useState('Dashboard');

  // الدالة دي بتحدد إيه اللي هيتعرض بناءً على القائمة الجانبية
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Farmers':
        return <Farmers />;
        case 'Lab Reports':
        return <LabReports />;
        case 'Audit Logs':
        return <AuditLogs />;
        case 'Settings':
        return <Settings />;
        case 'Lands Map':
        return <LandsMap />;
      default:
        // لو داس على شاشة لسه معملناهاش (زي Settings)
        return (
          <div className="flex items-center justify-center h-full bg-white rounded-xl border border-gray-100 shadow-sm min-h-[400px]">
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-400 mb-2">شاشة {currentScreen}</h2>
              <p className="text-gray-500">جاري العمل عليها في المراحل الجاية...</p>
            </div>
          </div>
        );
    }
  };

  return (
    // بنبعت الـ State للـ Layout عشان يغير لون الزرار لما ندوس عليه
    <Layout activeMenu={currentScreen} setActiveMenu={setCurrentScreen}>
      {renderScreen()}
    </Layout>
  );
}

export default App;