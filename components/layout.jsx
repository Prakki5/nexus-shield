import React, { useState } from 'react';
import { Menu, X, LogOut, Home, Shield, Lock, AlertTriangle, Book, MessageSquare, Brain, Smartphone, Menu as MenuIcon, Settings as SettingsIcon } from 'lucide-react';
import { View } from '../types';

const Layout = ({ currentView, onViewChange, isLoggedIn, onLogout, userEmail, userProvider, children }) => {
  const [sidebarOpen, setMenuOpen] = useState(false);

  const navItems = [
    { icon: Home, label: 'Dashboard', view: View.DASHBOARD },
    { icon: Shield, label: 'URL Scanner', view: View.URL_SCANNER },
    { icon: Lock, label: 'Password Checker', view: View.PASSWORD_CHECKER },
    { icon: AlertTriangle, label: 'File Scanner', view: View.FILE_SCANNER },
    { icon: Smartphone, label: 'QR Scanner', view: View.QR_CODE },
    { icon: Brain, label: 'AI Assistant', view: View.AI_ASSISTANT },
    { icon: Book, label: 'Security Quiz', view: View.QUIZ },
    { icon: MessageSquare, label: 'Feedback', view: View.FEEDBACK },
    { icon: Book, label: 'FAQs', view: View.FAQS },
    { icon: SettingsIcon, label: 'Profile', view: View.PROFILE }
  ];

  return React.createElement('div', { className: "flex h-screen bg-black text-white" },
    // Sidebar
    React.createElement('aside', { className: `${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:relative w-64 bg-gray-950 border-r border-gray-800 overflow-y-auto transition-all duration-300 z-50 h-full` },
      React.createElement('div', { className: "sticky top-0 flex items-center justify-between p-6 border-b border-gray-800 bg-gray-950" },
        React.createElement('div', { className: "text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent" }, "Nexus"),
        React.createElement('button', { onClick: () => setMenuOpen(false), className: "lg:hidden text-gray-500 hover:text-white" },
          React.createElement(X, { size: 20 })
        )
      ),

      React.createElement('nav', { className: "p-4 space-y-2" },
        navItems.map((item) =>
          React.createElement('button', {
            key: item.view,
            onClick: () => {
              onViewChange(item.view);
              setMenuOpen(false);
            },
            className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === item.view
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-gray-400 hover:text-white hover:bg-gray-900'
            }`
          },
            React.createElement(item.icon, { size: 20 }),
            React.createElement('span', { className: "font-semibold" }, item.label)
          )
        )
      ),

      React.createElement('div', { className: "absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-gray-950 space-y-3" },
        React.createElement('div', { className: "bg-gray-900 rounded-xl p-4" },
          React.createElement('p', { className: "text-xs text-gray-500 uppercase mb-2" }, "Logged in as"),
          React.createElement('p', { className: "text-sm font-semibold text-white break-all" }, userEmail || "User"),
          React.createElement('p', { className: "text-xs text-indigo-400 mt-1" }, userProvider || "")
        ),
        React.createElement('button', {
          onClick: onLogout,
          className: "w-full flex items-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 rounded-xl transition-all font-semibold"
        },
          React.createElement(LogOut, { size: 18 }),
          "Logout"
        )
      )
    ),

    // Main Content
    React.createElement('div', { className: "flex-1 flex flex-col overflow-hidden" },
      // Header
      React.createElement('header', { className: "sticky top-0 border-b border-gray-800 bg-gray-950/95 backdrop-blur-md px-6 py-4 z-40" },
        React.createElement('div', { className: "flex items-center justify-between" },
          React.createElement('button', { onClick: () => setMenuOpen(true), className: "lg:hidden text-gray-400 hover:text-white" },
            React.createElement(Menu, { size: 24 })
          ),
          React.createElement('div', null),
          React.createElement('button', { onClick: () => onViewChange(View.PROFILE), className: "text-gray-400 hover:text-white p-2" },
            React.createElement(SettingsIcon, { size: 20 })
          )
        )
      ),

      // Content Area
      React.createElement('main', { className: "flex-1 overflow-auto p-4 lg:p-8" }, children)
    ),

    // Mobile Bottom Nav
    React.createElement('nav', { className: "lg:hidden fixed bottom-0 left-0 right-0 bg-gray-950 border-t border-gray-800 flex justify-around p-2" },
      navItems.slice(0, 4).map((item) =>
        React.createElement('button', {
          key: item.view,
          onClick: () => onViewChange(item.view),
          className: `p-3 rounded-xl transition-all ${currentView === item.view ? 'text-indigo-400' : 'text-gray-500'}`
        },
          React.createElement(item.icon, { size: 20 })
        )
      )
    )
  );
};

export default Layout;
