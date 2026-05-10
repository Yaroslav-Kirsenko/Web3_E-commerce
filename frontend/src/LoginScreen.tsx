import React, { useState } from 'react';
import { Wallet, Mail, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import api from './api'; // Підключаємо наш міст до бекенду

interface LoginScreenProps {
  onLogin: () => void;
  onConnectWallet: () => void;
  onCreateAccount: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onConnectWallet, onCreateAccount }) => {
  const [activeTab, setActiveTab] = useState<'email' | 'wallet'>('email');

  // Стани для форми
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Функція логіну
  const handleRealLogin = async () => {
    try {
      setError('');
      // Точний шлях з твого Spring Boot контролера
      const response = await api.post('/api/auth/sign-in', {
        email: email,
        password: password
      });

      const token = response.data.token;
      if (token) {
        localStorage.setItem('token', token); // Зберігаємо токен
        onLogin(); // Відкриваємо каталог
      }
    } catch (err: any) {
      console.error("Помилка входу:", err);
      setError('Невірний email або пароль!');
    }
  };

  return (
      <div className="min-h-screen bg-[#F8F9FE] font-sans flex items-center justify-center p-6 relative overflow-hidden">

        {/* Декорації */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60"></div>

        <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 w-full max-w-[1000px] flex overflow-hidden relative z-10">

          {/* ЛІВА ЧАСТИНА: Форма входу */}
          <div className="w-full md:w-1/2 p-12 lg:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md shadow-purple-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl font-black text-gray-900">Welcome</h1>
            </div>
            <p className="text-gray-500 mb-10">Sign in to access your Web3 marketplace</p>

            <div className="flex gap-2 p-1.5 bg-gray-50 rounded-2xl border border-gray-100 mb-8">
              {(['email', 'wallet'] as const).map(tab => (
                  <button
                      key={tab} onClick={() => setActiveTab(tab)}
                      className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === tab ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    {tab === 'email' ? <Mail className="w-4 h-4" /> : <Wallet className="w-4 h-4" />}
                    {tab === 'email' ? 'Email Address' : 'Web3 Wallet'}
                  </button>
              ))}
            </div>

            <div className="space-y-6 flex-1 mb-10">
              {activeTab === 'email' ? (
                  <>
                    {/* Блок помилки */}
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm font-bold rounded-xl text-center border border-red-100">
                          {error}
                        </div>
                    )}

                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                          type="email" placeholder="Email Address"
                          value={email} onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                          type="password" placeholder="Password"
                          value={password} onChange={(e) => setPassword(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleRealLogin()} // Вхід по Enter
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <button
                        onClick={handleRealLogin}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-2xl py-5 font-black shadow-xl shadow-purple-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Sign In with Email
                    </button>
                  </>
              ) : (
                  <div className="text-center py-10 space-y-6">
                    <button onClick={onConnectWallet} className="w-full bg-white border-2 border-purple-600 text-purple-700 rounded-2xl py-5 font-black hover:bg-purple-50 transition-all flex items-center justify-center gap-3">
                      <Wallet className="w-5 h-5" /> Connect MetaMask
                    </button>
                  </div>
              )}
            </div>

            <div className="text-center text-sm text-gray-500 mt-auto">
              Don't have an account? <button onClick={onCreateAccount} className="font-bold text-purple-700 hover:underline">Create Account</button>
            </div>
          </div>

          {/* ПРАВА ЧАСТИНА: Градієнт */}
          <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-16 text-white flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex items-center gap-3 font-bold text-xl"><Wallet /> CryptoShop</div>
            <div className="relative z-10">
              <h2 className="text-4xl font-black leading-tight mb-12">The Future of Shopping is Here</h2>
              <div className="space-y-4">
                {['Aggregated deals', 'AI product insights', 'Web3 payments'].map(text => (
                    <div key={text} className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-green-300" /> {text}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};