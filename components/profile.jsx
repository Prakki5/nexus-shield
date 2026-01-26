import React, { useState } from 'react';
import { User, ShieldCheck, Mail, Cpu, Globe, Activity, Shield, Lock, Smartphone, Fingerprint } from 'lucide-react';

const Profile = ({ email, provider }) => {
  const accountStats = [
    { label: 'Security Level', value: 'Level 4 (High)', icon: Shield, color: 'text-indigo-400' },
    { label: 'Session Status', value: 'Active / Encrypted', icon: Activity, color: 'text-green-400' },
    { label: 'Uplink Node', value: 'Nexus Central', icon: Globe, color: 'text-blue-400' },
    { label: 'Account Integrity', value: '99.9%', icon: ShieldCheck, color: 'text-teal-400' },
  ];

  const getProviderBrand = () => {
    return provider.charAt(0).toUpperCase() + provider.slice(1);
  };

  return React.createElement(
    'div',
    { className: 'max-w-4xl mx-auto space-y-10 animate-reveal' },
    React.createElement(
      'div',
      { className: 'text-center space-y-6' },
      React.createElement(
        'div',
        { className: 'relative inline-block group' },
        React.createElement('div', { className: 'absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[3rem] blur opacity-40 group-hover:opacity-75 transition duration-1000' }),
        React.createElement(
          'div',
          { className: 'relative w-32 h-32 bg-gray-900 rounded-[2.5rem] border border-white/10 flex items-center justify-center text-indigo-400 shadow-2xl' },
          React.createElement(User, { size: 64, className: 'group-hover:scale-110 transition-transform duration-500' })
        ),
        React.createElement('div', { className: 'absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-gray-950 flex items-center justify-center' }, React.createElement('div', { className: 'w-2 h-2 bg-white rounded-full animate-pulse' }))
      ),
      React.createElement(
        'div',
        { className: 'space-y-2' },
        React.createElement('h2', { className: 'text-3xl font-black text-white italic uppercase tracking-tighter' }, email.split('@')[0]),
        React.createElement(
          'div',
          { className: 'flex items-center justify-center gap-3' },
          React.createElement('span', { className: 'bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 rounded-full border border-indigo-500/20' }, 'Nexus Architect'),
          React.createElement('span', { className: 'w-1 h-1 bg-gray-700 rounded-full' }),
          React.createElement('span', { className: 'text-gray-500 text-[10px] font-bold uppercase tracking-widest' }, `UID: NX-${(email.length * 7).toString(16).toUpperCase()}`)
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'grid grid-cols-1 md:grid-cols-2 gap-8' },
      React.createElement(
        'div',
        { className: 'glass-panel p-8 rounded-[2.5rem] border-white/5 space-y-6' },
        React.createElement(
          'div',
          { className: 'flex items-center gap-3 mb-2' },
          React.createElement(Fingerprint, { className: 'text-indigo-400', size: 24 }),
          React.createElement('h3', { className: 'text-sm font-black text-white uppercase tracking-widest italic' }, 'Identity Matrix')
        ),
        React.createElement(
          'div',
          { className: 'space-y-4' },
          React.createElement(
            'div',
            { className: 'bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center justify-between' },
            React.createElement(
              'div',
              null,
              React.createElement('p', { className: 'text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1' }, 'Authenticated Email'),
              React.createElement('p', { className: 'text-white font-mono text-sm' }, email)
            ),
            React.createElement(Mail, { size: 18, className: 'text-gray-600' })
          ),
          React.createElement(
            'div',
            { className: 'bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center justify-between' },
            React.createElement(
              'div',
              null,
              React.createElement('p', { className: 'text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1' }, 'Authorization Provider'),
              React.createElement('p', { className: 'text-white font-bold text-sm uppercase' }, getProviderBrand())
            ),
            React.createElement(Cpu, { size: 18, className: 'text-gray-600' })
          ),
          React.createElement(
            'div',
            { className: 'bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center justify-between' },
            React.createElement(
              'div',
              null,
              React.createElement('p', { className: 'text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1' }, 'MFA Hardware Key'),
              React.createElement('p', { className: 'text-white font-bold text-sm' }, 'Nexus Internal (Biometric)')
            ),
            React.createElement(Smartphone, { size: 18, className: 'text-gray-600' })
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'grid grid-cols-1 gap-4' },
        accountStats.map((stat, idx) =>
          React.createElement(
            'div',
            {
              key: idx,
              className: 'glass-panel p-6 rounded-2xl border-white/5 flex items-center gap-5 group hover:border-indigo-500/30 transition-all'
            },
            React.createElement('div', { className: `w-12 h-12 bg-white/5 ${stat.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform` }, React.createElement(stat.icon, { size: 24 })),
            React.createElement(
              'div',
              null,
              React.createElement('p', { className: 'text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-0.5' }, stat.label),
              React.createElement('p', { className: 'text-white font-black uppercase italic tracking-tighter' }, stat.value)
            )
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'glass-panel p-10 rounded-[3rem] border-indigo-500/20 bg-indigo-600/5 relative overflow-hidden group' },
      React.createElement('div', { className: 'absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity' }, React.createElement(Lock, { size: 120 })),
      React.createElement(
        'div',
        { className: 'relative z-10 space-y-4 max-w-xl' },
        React.createElement('h4', { className: 'text-xl font-black text-white italic uppercase tracking-tight' }, 'Advanced Security Configuration'),
        React.createElement(
          'p',
          { className: 'text-gray-400 text-sm leading-relaxed' },
          'Your Nexus account is currently running on the ',
          React.createElement('span', { className: 'text-white italic' }, 'Titan-X'),
          ' security protocol. All session data is ephemeral and encrypted at rest using decentralized key clusters.'
        ),
        React.createElement(
          'div',
          { className: 'flex gap-4 pt-2' },
          React.createElement('button', { className: 'px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-indigo-600/20' }, 'Update Keys'),
          React.createElement('button', { className: 'px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-white/10' }, 'Privacy Log')
        )
      )
    )
  );
};

export default Profile;
