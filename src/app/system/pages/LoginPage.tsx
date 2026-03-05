import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/app/system/auth/AuthProvider';
import { LogIn } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick login buttons for demo
  const quickLogin = async (userEmail: string) => {
    setEmail(userEmail);
    setPassword('demo');
    setError('');
    setIsLoading(true);

    try {
      await login(userEmail, 'demo');
      navigate('/dashboard');
    } catch (err) {
      setError('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block w-16 h-16 bg-black dark:bg-white rounded-xl flex items-center justify-center mb-4">
            <span className="text-white dark:text-black font-bold text-2xl">R</span>
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            ROCKEYE Partner Portal
          </h1>
          <p className="text-sm text-slate-600 dark:text-neutral-400 mt-2">
            Sign in to your account
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-slate-200 dark:border-neutral-700 p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none"
                placeholder="you@company.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>Loading...</>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Demo Users */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-neutral-700">
            <p className="text-xs text-slate-600 dark:text-neutral-400 mb-3">Quick Login (Demo):</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => quickLogin('admin@rockeye.com')}
                disabled={isLoading}
                className="px-3 py-2 text-xs bg-slate-100 dark:bg-neutral-700 text-slate-700 dark:text-neutral-300 rounded-lg hover:bg-slate-200 dark:hover:bg-neutral-600 transition-colors disabled:opacity-50"
              >
                Admin
              </button>
              <button
                onClick={() => quickLogin('john.manager@rockeye.com')}
                disabled={isLoading}
                className="px-3 py-2 text-xs bg-slate-100 dark:bg-neutral-700 text-slate-700 dark:text-neutral-300 rounded-lg hover:bg-slate-200 dark:hover:bg-neutral-600 transition-colors disabled:opacity-50"
              >
                Manager
              </button>
              <button
                onClick={() => quickLogin('lisa@acmecorp.com')}
                disabled={isLoading}
                className="px-3 py-2 text-xs bg-slate-100 dark:bg-neutral-700 text-slate-700 dark:text-neutral-300 rounded-lg hover:bg-slate-200 dark:hover:bg-neutral-600 transition-colors disabled:opacity-50"
              >
                Partner Admin
              </button>
              <button
                onClick={() => quickLogin('mike@techstart.io')}
                disabled={isLoading}
                className="px-3 py-2 text-xs bg-slate-100 dark:bg-neutral-700 text-slate-700 dark:text-neutral-300 rounded-lg hover:bg-slate-200 dark:hover:bg-neutral-600 transition-colors disabled:opacity-50"
              >
                Partner User
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
