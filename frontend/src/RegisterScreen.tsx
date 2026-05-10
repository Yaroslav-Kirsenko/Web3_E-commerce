import React, { useState } from 'react';
import { Wallet, User, Mail, Lock, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import api from './api'; // Підключаємо міст

interface RegisterScreenProps {
  onBackToLogin: () => void;
  onRegisterSuccess: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onBackToLogin, onRegisterSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  // Логіка переходу між кроками та реєстрації
  const handleNextStep = async () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      try {
        setError('');

        // Точний шлях реєстрації
        // УВАГА: переконайся, що в SignUpRequest.java поле називається `name` або зміни його тут на потрібне (наприклад, username)
        const response = await api.post('/api/auth/sign-up', {
          name: formData.name,
          email: formData.email,
          password: formData.password
        });

        // Зберігаємо токен, якщо він приходить у відповіді
        const token = response.data.token;
        if (token) {
          localStorage.setItem('token', token);
        }

        onRegisterSuccess(); // Переходимо в каталог після успіху
      } catch (err: any) {
        console.error("Помилка реєстрації:", err);
        setError('Помилка при створенні акаунту. Перевірте дані.');
      }
    }
  };

  const InputField = ({ icon: Icon, type, placeholder, value, onChange }: any) => (
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
        />
      </div>
  );

  return (
      <div className="min-h-screen bg-[#F8F9FE] font-sans flex items-center justify-center p-6">
        <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 w-full max-w-[1000px] flex overflow-hidden">

          {/* ЛІВА ЧАСТИНА: Форма */}
          <div className="w-full md:w-1/2 p-12 lg:p-16 flex flex-col">
            <button
                onClick={onBackToLogin}
                className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-purple-600 transition-colors mb-10 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Login
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-md shadow-purple-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl font-black text-gray-900">Create Account</h1>
            </div>
            <p className="text-gray-500 mb-10">Step {step} of 2: {step === 1 ? 'Basic Info' : 'Security'}</p>

            <div className="space-y-6 mb-10 flex-1">
              {error && (
                  <div className="p-3 bg-red-50 text-red-600 text-sm font-bold rounded-xl text-center border border-red-100">
                    {error}
                  </div>
              )}

              {step === 1 && (
                  <>
                    <InputField
                        icon={User} type="text" placeholder="Full Name"
                        value={formData.name} onChange={(e: any) => setFormData({...formData, name: e.target.value})}
                    />
                    <InputField
                        icon={Mail} type="email" placeholder="Email Address"
                        value={formData.email} onChange={(e: any) => setFormData({...formData, email: e.target.value})}
                    />
                  </>
              )}
              {step === 2 && (
                  <>
                    <InputField
                        icon={Lock} type="password" placeholder="Create Password"
                        value={formData.password} onChange={(e: any) => setFormData({...formData, password: e.target.value})}
                    />
                    <InputField
                        icon={Lock} type="password" placeholder="Confirm Password"
                    />
                  </>
              )}
            </div>

            <button
                onClick={handleNextStep}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-2xl py-5 font-black shadow-xl shadow-purple-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              {step === 1 ? 'Continue' : 'Create Web3 Account'}
            </button>
          </div>

          {/* ПРАВА ЧАСТИНА: Градієнт */}
          <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-16 text-white flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex items-center gap-3 font-bold text-xl">
              <Wallet /> CryptoShop
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl font-black leading-tight mb-6">Start Your Crypto Shopping Journey</h2>
              <p className="text-blue-100 leading-relaxed mb-10 text-sm">Access the best deals across Rozetka, Comfy, and OLX, all with secure cryptocurrency payments.</p>

              <div className="space-y-4">
                {[
                  'Single login for multiple stores',
                  'AI-powered product recommendations',
                  'Instant crypto payments (USDT, BTC, etc.)',
                  'Trustless & Secure Transactions'
                ].map(text => (
                    <div key={text} className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-green-300" /> {text}
                    </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 text-xs text-blue-200">© 2024 CryptoShop Inc. Platform version: 1.0</div>
          </div>
        </div>
      </div>
  );
};