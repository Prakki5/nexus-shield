import React, { useState, useEffect } from 'react';
import { Save, Eye, EyeOff, AlertCircle } from 'lucide-react';

const Settings = () => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Load saved API key from localStorage
    const savedKey = localStorage.getItem('GEMINI_API_KEY');
    if (savedKey) {
      setApiKey(savedKey);
    }
  }, []);

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError('Please enter an API key');
      return;
    }
    
    if (!apiKey.startsWith('AIza')) {
      setError('Invalid Gemini API key format');
      return;
    }

    localStorage.setItem('GEMINI_API_KEY', apiKey);
    setSaved(true);
    setError('');
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6">API Configuration</h2>

        <div className="space-y-4">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex gap-3">
            <AlertCircle className="text-blue-400 flex-shrink-0 mt-1" size={20} />
            <div className="text-sm text-blue-200">
              Get your free API key from{' '}
              <a
                href="https://ai.google.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-blue-300 underline"
              >
                Google Gemini AI
              </a>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Gemini API Key</label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setError('');
                }}
                placeholder="AIza..."
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showKey ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {error && (
              <p className="text-red-400 text-sm mt-2">{error}</p>
            )}
          </div>

          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold transition-all"
          >
            <Save size={18} />
            {saved ? 'Saved!' : 'Save API Key'}
          </button>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 text-sm text-gray-400 space-y-2">
            <p className="font-semibold text-white">How to set up:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Go to <span className="text-indigo-400">ai.google.dev</span></li>
              <li>Create a new API key</li>
              <li>Paste it above and click Save</li>
              <li>The AI Assistant will now work!</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
