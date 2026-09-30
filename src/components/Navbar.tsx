import React, { useState, useRef, useEffect } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { BrandLogo } from './BrandLogo';
import { 
  Bell, 
  Search, 
  Moon, 
  Sun, 
  ChevronDown, 
  User as UserIcon, 
  Mail, 
  LogOut, 
  Sparkles,
  ExternalLink,
  Shield,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { UserRole } from '../types';

export interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenSearch: () => void;
  onOpenAIHelper: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentTab, 
  onSelectTab, 
  onOpenSearch,
  onOpenAIHelper
}) => {
  const { 
    currentUser, 
    setCurrentUser, 
    users, 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead,
    setActiveEmailModal,
    darkMode, 
    toggleDarkMode 
  } = useHelpDesk();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Close popovers when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determine navigation items depending on role
  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'tickets', label: currentUser.role === 'employee' ? 'My Requests' : 'Ticket Queues' },
    ...(currentUser.role === 'agent' ? [{ id: 'dept-queue', label: 'Department View' }] : []),
    ...(currentUser.role === 'admin' ? [{ id: 'analytics', label: 'Management Analytics' }, { id: 'admin-settings', label: 'Admin Settings' }] : []),
    { id: 'knowledge-base', label: 'Knowledge Base' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#1E262B]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* ZONE 1: Brand Wordmark (Single primary brand element) */}
        <div 
          onClick={() => onSelectTab('dashboard')} 
          className="cursor-pointer shrink-0 transition-opacity hover:opacity-90"
        >
          <BrandLogo size="md" />
        </div>

        {/* ZONE 2: Clean 4-6 Text Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map(item => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap ${
                  isActive
                    ? 'text-[#FF6B00] bg-[#FF6B00]/10 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* ZONE 3: Actions Zone (Search, Notifications, Role Switcher, Profile) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Quick Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700/80 rounded-lg transition-colors border border-transparent hover:border-slate-300 dark:hover:border-slate-700"
            title="Search tickets and articles (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Search portal...</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-700">
              ⌘K
            </kbd>
          </button>

          {/* AI Assistant Quick Trigger */}
          <button
            onClick={onOpenAIHelper}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#263238] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200/80 dark:border-slate-700"
            title="Smart Triage & Knowledge Assistant"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span className="hidden md:inline">Smart Assistant</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(prev => !prev)}
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]"></span>
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#1E262B] rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="text-[11px] font-mono px-1.5 py-0.2 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] font-semibold">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] text-[#FF6B00] hover:underline font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.slice(0, 8).map(notif => (
                      <div
                        key={notif.id}
                        className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer text-xs ${
                          !notif.isRead ? 'bg-orange-50/40 dark:bg-orange-950/10' : ''
                        }`}
                        onClick={() => {
                          markNotificationRead(notif.id);
                          setActiveEmailModal(notif);
                          setShowNotifications(false);
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                            {notif.title}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">
                            {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-1 line-clamp-2">
                          {notif.message}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                          <span className="inline-flex items-center gap-1 text-[#FF6B00]">
                            <Mail className="w-3 h-3" />
                            <span>Preview Email Template</span>
                          </span>
                          {!notif.isRead && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400">
                    Click any alert to inspect the enterprise email payload
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Persona Switcher */}
          <div className="relative" ref={userRef}>
            <button
              onClick={() => setShowUserMenu(prev => !prev)}
              className="flex items-center gap-2 p-1.5 pl-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
            >
              <div className="w-7 h-7 rounded bg-[#263238] dark:bg-slate-700 text-white flex items-center justify-center font-bold text-xs">
                {currentUser.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="hidden xl:flex flex-col text-left leading-tight">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[120px]">
                  {currentUser.name}
                </span>
                <span className="text-[10px] text-slate-400 font-medium capitalize">
                  {currentUser.role} · {currentUser.department.replace(' Support', '')}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-100">
                {/* Current User Snapshot */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {currentUser.name}
                  </div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">
                    {currentUser.email}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="font-mono bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      {currentUser.employeeCode}
                    </span>
                    <span>{currentUser.designation}</span>
                  </div>
                </div>

                {/* Quick Persona Switcher (Crucial for testing all 3 user types!) */}
                <div className="p-3">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
                    Switch Test Persona
                  </div>
                  <div className="space-y-1">
                    {users.map(u => {
                      const isSelected = u.id === currentUser.id;
                      return (
                        <button
                          key={u.id}
                          onClick={() => {
                            setCurrentUser(u);
                            setShowUserMenu(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-left transition-colors ${
                            isSelected
                              ? 'bg-[#FF6B00]/10 text-[#FF6B00] font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="truncate pr-2">
                            <div className="font-medium truncate">{u.name}</div>
                            <div className="text-[10px] text-slate-400 capitalize">
                              {u.role} · {u.department}
                            </div>
                          </div>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Switch to Login / Logout */}
                <div className="p-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      onSelectTab('login');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Switch or Sign In to Another Account</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Primary CTA: Raise Ticket button */}
          <button
            onClick={() => onSelectTab('raise-ticket')}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-white bg-[#FF6B00] hover:bg-[#e05e00] active:scale-[0.98] rounded-lg transition-all shadow-xs whitespace-nowrap"
          >
            <span className="font-bold text-sm leading-none">+</span>
            <span>Raise Ticket</span>
          </button>

        </div>
      </div>
    </header>
  );
};
