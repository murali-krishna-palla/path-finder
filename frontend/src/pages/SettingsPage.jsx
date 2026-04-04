import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Bell, Shield, Eye, Trash2, LogOut, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SettingsPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    taskReminders: true,
    weeklyReport: true,
    publicProfile: false,
    twoFactorAuth: false,
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleToggle = (setting) => {
    setSettings({
      ...settings,
      [setting]: !settings[setting],
    });
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to backend
    setSaveMessage('Settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDeleteAccount = async () => {
    if (showDeleteConfirm) {
      // In a real app, this would call backend to delete account
      logout();
      navigate('/login');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Settings</h1>

      {saveMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          {saveMessage}
        </div>
      )}

      {/* Account Section */}
      <div className="card p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Shield size={24} /> Account Settings
        </h2>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded">
            <div>
              <p className="font-semibold">Email Address</p>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 bg-gray-50 rounded">
            <div>
              <p className="font-semibold">Account Name</p>
              <p className="text-gray-600">{user?.name}</p>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 bg-gray-50 rounded">
            <div>
              <p className="font-semibold">Account Created</p>
              <p className="text-gray-600">
                {new Date(user?.createdAt || Date.now()).toLocaleDateString()}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/change-password')}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded transition"
          >
            Change Password
          </button>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Bell size={24} /> Notification Preferences
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded hover:bg-gray-100 transition">
            <div>
              <p className="font-semibold">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive emails about your account activity</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex justify-between items-center p-4 bg-gray-50 rounded hover:bg-gray-100 transition">
            <div>
              <p className="font-semibold">Task Reminders</p>
              <p className="text-sm text-gray-600">Get reminded about upcoming tasks</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.taskReminders}
                onChange={() => handleToggle('taskReminders')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex justify-between items-center p-4 bg-gray-50 rounded hover:bg-gray-100 transition">
            <div>
              <p className="font-semibold">Weekly Report</p>
              <p className="text-sm text-gray-600">Receive a weekly summary of your progress</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.weeklyReport}
                onChange={() => handleToggle('weeklyReport')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="card p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Eye size={24} /> Privacy & Visibility
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded hover:bg-gray-100 transition">
            <div>
              <p className="font-semibold">Public Profile</p>
              <p className="text-sm text-gray-600">Allow others to view your profile and achievements</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.publicProfile}
                onChange={() => handleToggle('publicProfile')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex justify-between items-center p-4 bg-gray-50 rounded hover:bg-gray-100 transition">
            <div>
              <p className="font-semibold">Two-Factor Authentication</p>
              <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.twoFactorAuth}
                onChange={() => handleToggle('twoFactorAuth')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Save Settings Button */}
      <button
        onClick={handleSaveSettings}
        className="btn-primary w-full py-3 mb-6"
      >
        Save Settings
      </button>

      {/* Logout Section */}
      <div className="card p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <LogOut size={24} /> Session
        </h2>
        <button
          onClick={handleLogout}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded transition"
        >
          Logout
        </button>
      </div>

      {/* Contact & Support Section */}
      <div className="card p-6 mb-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <MessageSquare size={24} /> Contact & Support
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4 p-4 bg-blue-50 rounded">
            <Mail size={24} className="text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Email Support</h3>
              <p className="text-gray-600 text-sm mb-2">Get help via email</p>
              <a href="mailto:support@pathfinder.com" className="text-primary hover:underline">
                support@pathfinder.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-green-50 rounded">
            <Phone size={24} className="text-success mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Phone Support</h3>
              <p className="text-gray-600 text-sm mb-2">Call us for urgent issues</p>
              <a href="tel:+1234567890" className="text-success hover:underline">
                +1 (234) 567-890
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-purple-50 rounded">
            <MapPin size={24} className="text-secondary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Location</h3>
              <p className="text-gray-600 text-sm">
                PathFinder HQ<br />
                San Francisco, CA
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-orange-50 rounded">
            <MessageSquare size={24} className="text-warning mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Live Chat</h3>
              <p className="text-gray-600 text-sm mb-2">Chat with our support team</p>
              <button className="text-warning hover:underline font-semibold">
                Start Chat →
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h3 className="font-semibold mb-2">Frequently Asked Questions</h3>
          <p className="text-gray-600 text-sm mb-3">
            Have questions? Check our FAQ section for quick answers about account, billing, and features.
          </p>
          <button className="text-primary hover:underline font-semibold">
            View FAQ →
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card p-6 border-2 border-red-200 bg-red-50">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-red-600">
          <Trash2 size={24} /> Danger Zone
        </h2>
        <p className="text-gray-700 mb-4">
          Deleting your account is permanent and cannot be undone. All your data will be permanently removed.
        </p>
        
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded transition"
          >
            Delete Account
          </button>
        ) : (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded border-2 border-red-300">
              <p className="font-bold text-red-600 mb-3">Are you absolutely sure?</p>
              <p className="text-gray-700 mb-4">
                This action will permanently delete your account and all associated data. This cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition"
                >
                  Delete My Account
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
