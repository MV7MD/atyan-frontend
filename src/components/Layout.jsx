import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, Map, FlaskConical, 
  ClipboardList, Settings, Search, Bell, MapPin 
} from 'lucide-react';

const Layout = ({ children, activeMenu, setActiveMenu }) => {

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, badge: null },
    { name: 'Farmers', icon: Users, badge: null },
    { name: 'Lands Map', icon: Map, badge: null },
    { name: 'Lab Reports', icon: FlaskConical, badge: 7 },
    { name: 'Audit Logs', icon: ClipboardList, badge: null },
    { name: 'Settings', icon: Settings, badge: null },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col">
        {/* Logo */}
        <div className="h-20 flex items-center px-6 border-b border-gray-50">
          <div className="bg-emerald-600 p-2 rounded-lg mr-3">
             <span className="text-white font-bold text-xl leading-none">A</span>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-gray-900">Atyan</h1>
            <p className="text-xs text-gray-500">AgriTech Platform</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 py-6 px-4">
          <p className="text-xs font-semibold text-gray-400 mb-4 px-2 tracking-wider">MAIN MENU</p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveMenu(item.name)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-emerald-50 text-emerald-700 font-medium' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center">
                    <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-emerald-600' : 'text-gray-400'}`} />
                    {item.name}
                  </div>
                  {item.badge && (
                    <span className="bg-amber-100 text-amber-700 py-0.5 px-2 rounded-full text-xs font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm mr-3">
              AD
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500 truncate">admin@atyan.ag</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="h-20 bg-white flex items-center justify-between px-8 border-b border-gray-100">
          <div className="relative w-96">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search lands, farmers, reports..." 
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block pl-10 p-2.5"
            />
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full text-sm font-medium border border-emerald-100">
              <MapPin className="w-4 h-4 mr-1.5" />
              Luxor, Egypt
            </div>
            
            <div className="relative cursor-pointer">
              <Bell className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                4
              </span>
            </div>

            <div className="flex items-center space-x-2 cursor-pointer">
               <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                  A
                </div>
               <span className="text-sm font-medium text-gray-700">Admin</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-8">
          {children}
        </main>
        
      </div>
    </div>
  );
};

export default Layout;