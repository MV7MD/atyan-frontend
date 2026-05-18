import React, { useState } from 'react';
import { User, Bell, Globe, Moon, Check } from 'lucide-react';

// مكون صغير (Component) عشان نرسم شكل زرار الـ Toggle (التفعيل/الإلغاء)
const ToggleSwitch = ({ isOn, onToggle }) => {
  return (
    <div 
      onClick={onToggle}
      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isOn ? 'bg-emerald-500' : 'bg-gray-300'}`}
    >
      <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${isOn ? 'translate-x-5' : ''}`} />
    </div>
  );
};

const Settings = () => {
  // حالات (States) لتخزين اختيارات المستخدم
  const [activeTab, setActiveTab] = useState('Profile');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [newRegistrations, setNewRegistrations] = useState(true);
  const [failedReports, setFailedReports] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // حالة الوضع المظلم

  return (
    <div className="space-y-6 max-w-5xl">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-500 mt-1">Manage your account and platform preferences</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar (Settings Navigation) */}
        <div className="w-full md:w-64 space-y-1">
          <button 
            onClick={() => setActiveTab('Profile')}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'Profile' ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <User className={`w-4 h-4 mr-3 ${activeTab === 'Profile' ? 'text-emerald-600' : 'text-gray-400'}`} />
            Profile
          </button>
          
          <button 
            onClick={() => setActiveTab('Notifications')}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'Notifications' ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Bell className={`w-4 h-4 mr-3 ${activeTab === 'Notifications' ? 'text-emerald-600' : 'text-gray-400'}`} />
            Notifications
          </button>

          <button 
            onClick={() => setActiveTab('Region')}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'Region' ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Globe className={`w-4 h-4 mr-3 ${activeTab === 'Region' ? 'text-emerald-600' : 'text-gray-400'}`} />
            Region Configuration
          </button>

          <button 
            onClick={() => setActiveTab('Display')}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'Display' ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Moon className={`w-4 h-4 mr-3 ${activeTab === 'Display' ? 'text-emerald-600' : 'text-gray-400'}`} />
            Display Preferences
          </button>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 space-y-6">
          
          {/* Profile Section */}
          {activeTab === 'Profile' && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Personal Information</h3>
              
              <div className="flex items-center mb-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xl font-bold mr-4">
                  AD
                </div>
                <button className="px-4 py-2 bg-white border border-emerald-200 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-50 transition-colors">
                  Change Avatar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" defaultValue="Admin User" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <input type="text" defaultValue="System Administrator" disabled className="w-full px-4 py-2 border border-gray-100 bg-gray-50 text-gray-500 rounded-lg text-sm cursor-not-allowed" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" defaultValue="admin@atyan.ag" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                </div>
              </div>
            </div>
          )}

          {/* Notifications Section */}
          {activeTab === 'Notifications' && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Alert Preferences</h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Email Alerts</h4>
                    <p className="text-sm text-gray-500">Receive daily summaries via email</p>
                  </div>
                  <ToggleSwitch isOn={emailAlerts} onToggle={() => setEmailAlerts(!emailAlerts)} />
                </div>
                
                <div className="border-t border-gray-50 pt-6 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">New Registrations</h4>
                    <p className="text-sm text-gray-500">Alerts when a new land is registered</p>
                  </div>
                  <ToggleSwitch isOn={newRegistrations} onToggle={() => setNewRegistrations(!newRegistrations)} />
                </div>

                <div className="border-t border-gray-50 pt-6 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Failed Lab Reports</h4>
                    <p className="text-sm text-gray-500">Immediate alerts for rejected reports</p>
                  </div>
                  <ToggleSwitch isOn={failedReports} onToggle={() => setFailedReports(!failedReports)} />
                </div>
              </div>
            </div>
          )}

          {/* Region Configuration Section */}
          {activeTab === 'Region' && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Active Governorate</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Region</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-white">
                  <option>Luxor</option>
                  <option>Qena</option>
                  <option>Aswan</option>
                </select>
                <p className="text-xs text-gray-500 mt-2">This sets the default view for the Lands Map and Dashboard statistics.</p>
              </div>
            </div>
          )}

          {/* Display Preferences (Dark Mode) */}
          {activeTab === 'Display' && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Appearance</h3>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Dark Mode</h4>
                  <p className="text-sm text-gray-500">Switch between light and dark themes</p>
                </div>
                <ToggleSwitch isOn={darkMode} onToggle={() => setDarkMode(!darkMode)} />
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button className="flex items-center px-6 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm">
              <Check className="w-4 h-4 mr-2" /> Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;