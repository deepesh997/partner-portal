import { useState } from 'react';
import { Bell, BellOff, Mail, Globe, Monitor, Moon, Sun, Shield, Key, Lock, Database, Download, Trash2, CheckCircle, User, Building2, CreditCard, Smartphone, Laptop, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface SettingsProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Settings({ isDarkMode, onToggleDarkMode }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'notifications' | 'appearance' | 'security' | 'data' | 'sessions'>('notifications');
  
  // Notification Settings
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [productUpdates, setProductUpdates] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  
  // Appearance Settings
  const [language, setLanguage] = useState('English');
  const [timezone, setTimezone] = useState('Pacific Time (PT)');
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY');
  
  // Security Settings
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [loginNotifications, setLoginNotifications] = useState(true);

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Monitor },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'data', label: 'Data & Privacy', icon: Database },
    { id: 'sessions', label: 'Active Sessions', icon: Smartphone }
  ];

  const activeSessions = [
    { id: 1, device: 'Chrome on MacBook Pro', location: 'San Francisco, CA', lastActive: 'Active now', isCurrent: true },
    { id: 2, device: 'Safari on iPhone 15', location: 'San Francisco, CA', lastActive: '2 hours ago', isCurrent: false },
    { id: 3, device: 'Chrome on Windows', location: 'New York, NY', lastActive: '1 day ago', isCurrent: false }
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className={`text-3xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Settings
          </h1>
          <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
            Manage your account preferences and settings
          </p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <div className={`w-64 rounded-xl border p-2 h-fit ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? isDarkMode
                        ? 'bg-neutral-700 text-white'
                        : 'bg-slate-100 text-slate-900'
                      : isDarkMode
                      ? 'text-neutral-400 hover:bg-neutral-700 hover:text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Push Notifications
                  </h3>
                  <div className="space-y-4">
                    <div className={`flex items-center justify-between p-4 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}>
                      <div className="flex items-center gap-3">
                        {pushNotifications ? (
                          <Bell className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        ) : (
                          <BellOff className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                        )}
                        <div>
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Enable Push Notifications
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Receive notifications in the portal
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setPushNotifications(!pushNotifications)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          pushNotifications 
                            ? 'bg-blue-600' 
                            : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                        }`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          pushNotifications ? 'translate-x-6' : 'translate-x-0'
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
                            Receive email updates about your activity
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
                        <Globe className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div>
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Product Updates
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Get notified about new features and releases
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

                    <div className={`flex items-center justify-between p-4 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Mail className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div>
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Weekly Digest
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Receive a weekly summary of your activities
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setWeeklyDigest(!weeklyDigest)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          weeklyDigest 
                            ? 'bg-blue-600' 
                            : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                        }`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          weeklyDigest ? 'translate-x-6' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>

                    <div className={`flex items-center justify-between p-4 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Shield className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div>
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Security Alerts
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Important security and account updates
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSecurityAlerts(!securityAlerts)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          securityAlerts 
                            ? 'bg-blue-600' 
                            : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                        }`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          securityAlerts ? 'translate-x-6' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Theme
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <button
                      onClick={() => onToggleDarkMode()}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        !isDarkMode
                          ? 'border-blue-600'
                          : isDarkMode
                          ? 'border-neutral-600 hover:border-neutral-500'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      <div className="w-full h-20 bg-white rounded-lg mb-3 border border-slate-200"></div>
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4" strokeWidth={1.5} />
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Light</span>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => onToggleDarkMode()}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        isDarkMode
                          ? 'border-blue-600'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      <div className="w-full h-20 bg-neutral-900 rounded-lg mb-3 border border-neutral-700"></div>
                      <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4" strokeWidth={1.5} />
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Dark</span>
                      </div>
                    </button>

                    <button
                      className={`p-4 rounded-lg border-2 transition-all ${
                        isDarkMode
                          ? 'border-neutral-600 hover:border-neutral-500'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      <div className="w-full h-20 bg-gradient-to-r from-white to-neutral-900 rounded-lg mb-3 border border-slate-300"></div>
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4" strokeWidth={1.5} />
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>System</span>
                      </div>
                    </button>
                  </div>
                </div>

                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Localization
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Language
                      </label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className={`w-full px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                        <option>Japanese</option>
                      </select>
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Timezone
                      </label>
                      <select
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className={`w-full px-4 py-2 rounded-lg border ${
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
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Date Format
                      </label>
                      <select
                        value={dateFormat}
                        onChange={(e) => setDateFormat(e.target.value)}
                        className={`w-full px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option>MM/DD/YYYY</option>
                        <option>DD/MM/YYYY</option>
                        <option>YYYY-MM-DD</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Password & Authentication
                  </h3>
                  <div className="space-y-3">
                    <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                      isDarkMode 
                        ? 'bg-neutral-700 hover:bg-neutral-600' 
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Key className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div className="text-left">
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Change Password
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Last changed 30 days ago
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Update →
                      </span>
                    </button>

                    <div className={`flex items-center justify-between p-4 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Shield className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div>
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Two-Factor Authentication
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Add an extra layer of security
                          </p>
                        </div>
                      </div>
                      <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                        isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                      }`}>
                        <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                        Enabled
                      </span>
                    </div>

                    <div className={`flex items-center justify-between p-4 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Bell className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div>
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Login Notifications
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Get notified of new login attempts
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setLoginNotifications(!loginNotifications)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          loginNotifications 
                            ? 'bg-blue-600' 
                            : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                        }`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          loginNotifications ? 'translate-x-6' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Session Settings
                  </h3>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      Auto-logout after inactivity
                    </label>
                    <select
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(e.target.value)}
                      className={`w-full px-4 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="240">4 hours</option>
                      <option value="never">Never</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Data & Privacy Tab */}
            {activeTab === 'data' && (
              <div className="space-y-6">
                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Data Management
                  </h3>
                  <div className="space-y-3">
                    <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                      isDarkMode 
                        ? 'bg-neutral-700 hover:bg-neutral-600' 
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Download className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div className="text-left">
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Download Your Data
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Export all your account data
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Export →
                      </span>
                    </button>

                    <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                      isDarkMode 
                        ? 'bg-neutral-700 hover:bg-neutral-600' 
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Database className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                        <div className="text-left">
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Clear Cache
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Remove temporary data
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Clear →
                      </span>
                    </button>
                  </div>
                </div>

                <div className={`rounded-xl border border-red-500/30 p-6 ${
                  isDarkMode ? 'bg-red-500/10' : 'bg-red-50'
                }`}>
                  <div className="flex items-start gap-3 mb-4">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Danger Zone
                      </h3>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        These actions are permanent and cannot be undone
                      </p>
                    </div>
                  </div>
                  <button className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDarkMode
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}>
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {/* Active Sessions Tab */}
            {activeTab === 'sessions' && (
              <div className="space-y-6">
                <div className={`rounded-xl border p-6 ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Active Sessions
                    </h3>
                    <button className={`text-sm font-medium ${isDarkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'}`}>
                      Sign out all devices
                    </button>
                  </div>
                  <div className="space-y-3">
                    {activeSessions.map((session) => (
                      <div
                        key={session.id}
                        className={`p-4 rounded-lg border ${
                          session.isCurrent
                            ? isDarkMode
                              ? 'bg-blue-500/10 border-blue-500/30'
                              : 'bg-blue-50 border-blue-200'
                            : isDarkMode
                            ? 'bg-neutral-700 border-neutral-600'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              isDarkMode ? 'bg-neutral-600' : 'bg-slate-200'
                            }`}>
                              <Laptop className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                            </div>
                            <div>
                              <p className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {session.device}
                                {session.isCurrent && (
                                  <span className={`ml-2 flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                                    isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                                  }`}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                    Current
                                  </span>
                                )}
                              </p>
                              <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {session.location}
                              </p>
                              <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                {session.lastActive}
                              </p>
                            </div>
                          </div>
                          {!session.isCurrent && (
                            <button className={`text-sm font-medium ${isDarkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'}`}>
                              Sign out
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
