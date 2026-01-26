import React, { useState } from 'react';
import { ShieldCheck, Mail, Loader2, AlertCircle, ArrowRight, Shield } from 'lucide-react';

/**
 * Login component with provider logos shown next to the Shield symbol.
 * - Clicking a provider logo in the header initiates provider login (calls onLogin with empty email and provider).
 * - The form still lets users select a provider and submit an email.
 *
 * Props:
 * - onLogin(email: string, provider: string)  // email may be '' when provider-initiated login is used
 */
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState('nexus');

  const providers = [
    { id: 'nexus', label: 'Nexus' },
    { id: 'google', label: 'Google' },
    { id: 'apple', label: 'Apple' },
    { id: 'microsoft', label: 'Microsoft' }
  ];

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const startVerification = (emailArg, providerArg) => {
    setIsVerifying(true);
    setSelectedProvider(providerArg);
    // Simulate verification / OAuth redirect. Replace this with a real OAuth flow.
    setTimeout(() => {
      onLogin(emailArg, providerArg);
    }, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email');
      return;
    }

    startVerification(email, selectedProvider);
  };

  const handleProviderHeaderClick = (providerId) => {
    // Provider-initiated login (no email). Call onLogin with empty string for email.
    startVerification('', providerId);
  };

  const getProviderColor = () => {
    const colors = {
      nexus: 'from-indigo-500 to-purple-600',
      google: 'from-red-400 via-yellow-400 to-green-400',
      apple: 'from-gray-400 to-gray-600',
      microsoft: 'from-blue-400 to-green-400'
    };
    return colors[selectedProvider] || colors.nexus;
  };

  const ProviderIcon = ({ provider, size = 18 }) => {
    if (provider === 'google') {
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
          <path d="M44.5 20H24v8.5h11.9C34.3 32.7 30.7 36 25.9 36 18.9 36 13 30.1 13 23s5.9-13 12.9-13c3.5 0 6.7 1.4 9 3.7l6.1-6.1C37.6 4.6 31.7 2 25.9 2 13.7 2 3.9 11.8 3.9 24s9.8 22 22 22c12.1 0 21.2-8.6 21.2-21.5 0-1.4-.1-2.6-.8-4.5z" fill="#4285F4"/>
          <path d="M6.3 14.4l7.1 5.2C15 16.6 19.9 13 25.9 13c3.5 0 6.7 1.4 9 3.7l6.1-6.1C37.6 4.6 31.7 2 25.9 2 16.8 2 9.1 7.9 6.3 14.4z" fill="#34A853"/>
          <path d="M25.9 46c6.1 0 11.6-2.2 15.8-6l-7.2-5.9c-2.2 1.6-5 2.6-8.6 2.6-4.8 0-8.4-3.3-9.7-8h-7.1C9 36.9 16.7 46 25.9 46z" fill="#FBBC05"/>
          <path d="M44.5 20H24v8.5h11.9C34.6 31 30.9 34 25.9 34c-4.8 0-8.4-3.3-9.7-8h-7.1C9 36.9 16.7 46 25.9 46c12.1 0 21.2-8.6 21.2-21.5 0-1.4-.1-2.6-.8-4.5z" fill="#EA4335" opacity="0.0"/>
        </svg>
      );
    }

    if (provider === 'apple') {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M16.365 1.43c0 1.02-.39 2.02-1.1 2.75-.75.78-1.8 1.3-2.78 1.22-.08-1.05.32-2.13 1.03-2.84.74-.74 1.96-1.41 2.85-.87zM20.5 8.1c-.07-.54-.3-1.1-.69-1.62-1.05-1.43-2.95-1.8-4.47-1.8-1.92 0-2.9.67-4.32.67-1.45 0-2.42-.66-4.1-.66-2 .02-4.16 1.17-5.22 3.27-2.23 3.86-.56 9.6 1.6 12.72 1.06 1.5 2.32 3.17 3.98 3.11 1.6-.06 2.2-1.02 4.12-1.02 1.9 0 2.5 1.02 4.1 1 1.8-.02 2.92-1.51 3.98-3.01 1.03-1.45 1.4-2.86 1.41-2.93-.03-.01-4.02-1.54-4.04-6.08.02-3.07 2.53-4.45 2.6-4.52z" />
        </svg>
      );
    }

    if (provider === 'microsoft') {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
          <rect x="3" y="3" width="7" height="7" fill="#f35325" />
          <rect x="14" y="3" width="7" height="7" fill="#81bc06" />
          <rect x="3" y="14" width="7" height="7" fill="#05a6f0" />
          <rect x="14" y="14" width="7" height="7" fill="#ffba08" />
        </svg>
      );
    }

    return <Shield size={size} />;
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-pink-600/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md space-y-8">
        {/* Header: title + provider logos beside shield */}
        <div className="text-center space-y-4 animate-reveal">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-3">
              <ShieldCheck size={32} className="text-indigo-400" />
              <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent italic">
                NEXUS SHIELD
              </h1>
            </div>

            {/* Provider logos shown to the right of the shield/title */}
            <div className="ml-3 flex items-center gap-2">
              {providers.map((p) => (
                <button
                  key={`header-${p.id}`}
                  onClick={() => handleProviderHeaderClick(p.id)}
                  title={`Sign in with ${p.label}`}
                  aria-label={`Sign in with ${p.label}`}
                  className={`p-2 rounded-full transition-transform transform ${selectedProvider === p.id ? 'scale-110 ring-2 ring-indigo-500' : 'hover:scale-105'} bg-white/6`}
                >
                  <ProviderIcon provider={p.id} size={18} />
                </button>
              ))}
            </div>
          </div>

          <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">
            Advanced Cybersecurity & Knowledge Hub
          </p>
        </div>

        {isVerifying ? (
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="animate-spin text-indigo-500" size={64} />
            <div className="text-center">
              <p className="text-white font-black text-xl italic uppercase tracking-tighter">
                Establishing Secure Uplink
              </p>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">
                {`Syncing ${selectedProvider} biometric keys${email ? ` for: ${email}` : ''}`}
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-black text-white italic uppercase tracking-tight">
                  Access Gateway
                </h2>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  Select your authorization channel
                </p>
              </div>

              {/* provider selection grid (kept for clarity) */}
              <div className="grid grid-cols-4 gap-3">
                {providers.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProvider(p.id)}
                    aria-pressed={selectedProvider === p.id}
                    title={p.label}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center transition-all border ${
                      selectedProvider === p.id
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg'
                        : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/8'
                    }`}
                  >
                    <ProviderIcon provider={p.id} size={20} />
                    <span className="text-[10px] font-bold uppercase mt-1">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r ${getProviderColor()} rounded-2xl blur opacity-10 transition duration-500`}
                  />
                  <div className="relative flex items-center">
                    <Mail className="absolute left-5 text-gray-500 transition-colors" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full bg-black/60 border border-white/10 text-white pl-14 pr-6 py-5 rounded-2xl focus:outline-none focus:border-indigo-500/50 transition-all font-mono text-sm"
                      disabled={isVerifying}
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-[10px] font-bold uppercase px-1">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className={`w-full ${isVerifying ? 'bg-gray-700 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500'} text-white font-black py-5 rounded-2xl transition-all shadow-xl active:scale-[0.97] flex items-center justify-center gap-3 uppercase italic`}
                disabled={isVerifying}
              >
                {`Confirm via ${selectedProvider.charAt(0).toUpperCase() + selectedProvider.slice(1)} `}
                <ArrowRight size={20} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;