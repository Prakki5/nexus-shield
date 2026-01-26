import React, { useState } from 'react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ShieldAlert, TrendingUp, Activity, Zap } from 'lucide-react';

const Dashboard = () => {
  const areaData = [
    { name: 'Safe', threats: 0, safe: 45 },
    { name: 'Week 1', threats: 8, safe: 52 },
    { name: 'Week 2', threats: 12, safe: 58 },
    { name: 'Week 3', threats: 5, safe: 68 },
    { name: 'Week 4', threats: 15, safe: 75 }
  ];

  const pieData = [
    { name: 'Phishing', value: 35, color: '#ef4444' },
    { name: 'Malware', value: 28, color: '#f97316' },
    { name: 'Suspicious', value: 22, color: '#eab308' },
    { name: 'Safe', value: 15, color: '#22c55e' }
  ];

  const stats = [
    { label: 'Threats Detected', value: '42', icon: ShieldAlert, color: 'text-red-500' },
    { label: 'Safe Scans', value: '198', icon: TrendingUp, color: 'text-green-500' },
    { label: 'Integrity Score', value: '94%', icon: Activity, color: 'text-blue-500' },
    { label: 'Real-time Status', value: 'Active', icon: Zap, color: 'text-yellow-500' }
  ];

  return React.createElement('div', { className: "space-y-8 animate-fadeIn" },
    React.createElement('div', { className: "text-center space-y-3" },
      React.createElement('h2', { className: "text-4xl font-bold text-white" }, "Security Operations Center"),
      React.createElement('p', { className: "text-gray-400" }, "Real-time threat analysis and system integrity insights")
    ),

    React.createElement('div', { className: "grid grid-cols-2 lg:grid-cols-4 gap-4" },
      stats.map((stat, idx) =>
        React.createElement('div', { key: idx, className: "bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group" },
          React.createElement('div', { className: `w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gray-700 transition-all` },
            React.createElement(stat.icon, { size: 24, className: stat.color })
          ),
          React.createElement('p', { className: "text-gray-500 text-xs font-semibold mb-2 uppercase tracking-wider" }, stat.label),
          React.createElement('p', { className: "text-2xl font-bold text-white" }, stat.value)
        )
      )
    ),

    React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-2 gap-6" },
      React.createElement('div', { className: "bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-all shadow-xl" },
        React.createElement('h3', { className: "text-lg font-bold text-white mb-6 flex items-center gap-2" },
          React.createElement('div', { className: "w-1 h-6 bg-indigo-500 rounded-full" }),
          "Threat Timeline"
        ),
        React.createElement(ResponsiveContainer, { width: "100%", height: 300 },
          React.createElement(AreaChart, { data: areaData },
            React.createElement(CartesianGrid, { strokeDasharray: "3 3", stroke: "#374151", vertical: false }),
            React.createElement(XAxis, { dataKey: "name", stroke: "#9ca3af", style: { fontSize: "12px" } }),
            React.createElement(YAxis, { stroke: "#9ca3af", style: { fontSize: "12px" } }),
            React.createElement(Tooltip, {
              contentStyle: { backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "12px", color: "#fff" }
            }),
            React.createElement(Legend, { wrapperStyle: { color: "#9ca3af" } }),
            React.createElement(Area, { type: "monotone", dataKey: "safe", stackId: "1", stroke: "#22c55e", fill: "#22c55e", fillOpacity: 0.3 }),
            React.createElement(Area, { type: "monotone", dataKey: "threats", stackId: "1", stroke: "#ef4444", fill: "#ef4444", fillOpacity: 0.3 })
          )
        )
      ),

      React.createElement('div', { className: "bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-all shadow-xl flex flex-col items-center justify-center" },
        React.createElement('h3', { className: "text-lg font-bold text-white mb-6 w-full flex items-center gap-2" },
          React.createElement('div', { className: "w-1 h-6 bg-orange-500 rounded-full" }),
          "Threat Classification"
        ),
        React.createElement(ResponsiveContainer, { width: "100%", height: 300 },
          React.createElement(PieChart, null,
            React.createElement(Pie, {
              data: pieData,
              cx: "50%",
              cy: "50%",
              innerRadius: 60,
              outerRadius: 100,
              paddingAngle: 2,
              dataKey: "value"
            },
              pieData.map((entry, idx) =>
                React.createElement(Cell, { key: idx, fill: entry.color })
              )
            ),
            React.createElement(Tooltip, { contentStyle: { backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "12px", color: "#fff" } })
          )
        ),
        React.createElement('div', { className: "flex gap-4 mt-4 flex-wrap justify-center" },
          pieData.map((item, idx) =>
            React.createElement('div', { key: idx, className: "text-sm" },
              React.createElement('span', { className: "inline-block w-3 h-3 rounded-full mr-2", style: { backgroundColor: item.color } }),
              React.createElement('span', { className: "text-gray-400" }, `${item.name}: ${item.value}%`)
            )
          )
        )
      )
    )
  );
};

export default Dashboard;
