import React, { useState } from 'react';
import { LogOut, User, Bell } from 'lucide-react';
import { BellIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { isCollapsed } = useSidebar();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = async () => {
    await logout();
    setShowProfileMenu(false);
  };

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 fixed top-0 left-0 right-0 z-30 shadow-lg">
      <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        {/* Sol Taraf - Logo */}
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <h1 className={`text-xl font-bold text-white transition-all duration-300 ${
              isCollapsed ? 'md:ml-0' : 'md:ml-0'
            }`}>
              Maaş & Çalışma Takibi
            </h1>
          </div>
        </div>

        {/* Sağ Taraf - Kullanıcı Bilgileri */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Bildirim Butonu */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-lg transition-colors"
              title="Bildirimler"
            >
              <BellIcon className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Bildirim Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-dark-lg border border-gray-700 z-50">
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-3">Bildirimler</h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    <p className="text-gray-400 text-sm">Henüz bildirim yok</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profil Menüsü */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-md">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-white">{user?.name || 'Kullanıcı'}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
              </div>
            </button>

            {/* Profil Dropdown */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-lg shadow-dark-lg border border-gray-700 z-50">
                <div className="p-4 border-b border-gray-700">
                  <p className="text-white font-semibold text-sm">{user?.name || 'Kullanıcı'}</p>
                  <p className="text-gray-400 text-xs">{user?.email}</p>
                </div>
                <div className="p-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-2 text-red-400 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Çıkış Yap</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;