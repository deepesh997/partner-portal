import { useState } from 'react';
import { User, Mail, Phone, Building, MapPin, Calendar, Bell, BellOff, Key, Shield, Globe, Edit, Save, X, CheckCircle, LogOut } from 'lucide-react';

interface MyProfileProps {
  isDarkMode: boolean;
  onLogout?: () => void;
}

export function MyProfile({ isDarkMode, onLogout }: MyProfileProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'settings'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [productUpdates, setProductUpdates] = useState(true);

  // Mock user data
  const [userData, setUserData] = useState({
    name: 'John Anderson',
    email: 'john.anderson@company.com',
    phone: '+1 (555) 123-4567',
    role: 'Senior Partner Manager',
    department: 'Sales & Partnerships',
    location: 'San Francisco, CA',
    timezone: 'Pacific Time (PT)',
    joinedDate: '2023-06-15'
  });

  const tabs = [
    { id: 'profile', label: 'Profile Information' },
    { id: 'settings', label: 'Settings & Preferences' }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Add save logic here
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-5xl mx-auto p-6">
        {/* Header */}
        <div className={`rounded-xl border p-6 mb-6 ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center ${
                isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'
              }`}>
                <User className={`w-10 h-10 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
              </div>
              <div>
                <h1 className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {userData.name}
                </h1>
                <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {userData.role}
                </p>
                <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                  isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                }`}>
                  <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                  Active
                </span>
              </div>
            </div>
            {!isEditing && activeTab === 'profile' && (
              <button
                onClick={() => setIsEditing(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Edit className="w-4 h-4" strokeWidth={1.5} />
                Edit Profile
              </button>
            )}
            {isEditing && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Save className="w-4 h-4" strokeWidth={1.5} />
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className={`p-2 rounded-lg transition-all ${
                    isDarkMode
                      ? 'hover:bg-neutral-700 text-neutral-400 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex gap-2 mb-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setIsEditing(false);
              }}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>
          ))}
        </div>

        {/* Profile Information Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Personal Information */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={userData.name}
                      onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  ) : (
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {userData.name}
                    </p>
                  )}
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Email Address
                  </label>
                  <div className="flex items-center gap-2">
                    <Mail className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {userData.email}
                    </p>
                  </div>
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={userData.phone}
                      onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Phone className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {userData.phone}
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Location
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={userData.location}
                      onChange={(e) => setUserData({ ...userData, location: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <MapPin className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {userData.location}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Work Information */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Work Information
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Role
                  </label>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {userData.role}
                  </p>
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Department
                  </label>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {userData.department}
                  </p>
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Timezone
                  </label>
                  {isEditing ? (
                    <select
                      value={userData.timezone}
                      onChange={(e) => setUserData({ ...userData, timezone: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      <option>Pacific Time (PT)</option>
                      <option>Mountain Time (MT)</option>
                      <option>Central Time (CT)</option>
                      <option>Eastern Time (ET)</option>
                    </select>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Globe className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {userData.timezone}
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className={`block text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Member Since
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {new Date(userData.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Notification Preferences */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Notification Preferences
              </h3>
              <div className="space-y-4">
                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    {notificationsEnabled ? (
                      <Bell className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    ) : (
                      <BellOff className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                    )}
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Push Notifications
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Receive notifications in the portal
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      notificationsEnabled 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      notificationsEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <Mail className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Email Notifications
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Receive email updates
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setEmailNotifications(!emailNotifications)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      emailNotifications 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      emailNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <Building className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Product Updates
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        New features and releases
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setProductUpdates(!productUpdates)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      productUpdates 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      productUpdates ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Security
              </h3>
              <div className="space-y-3">
                <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'bg-neutral-700 hover:bg-neutral-600' 
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <Key className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Change Password
                    </span>
                  </div>
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Last changed 30 days ago
                  </span>
                </button>
                <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'bg-neutral-700 hover:bg-neutral-600' 
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <Shield className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Two-Factor Authentication
                    </span>
                  </div>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                    isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                  }`}>
                    <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                    Enabled
                  </span>
                </button>
              </div>
            </div>

            {/* Logout */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Account Actions
              </h3>
              <button
                onClick={onLogout}
                className={`w-full flex items-center gap-3 p-4 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400' 
                    : 'bg-red-50 hover:bg-red-100 text-red-600'
                }`}
              >
                <LogOut className="w-5 h-5" strokeWidth={1.5} />
                <span className="text-sm font-medium">
                  Logout
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
