import React, { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, Timer, Wallet, CheckCircle2,  } from 'lucide-react';
import { type Product, STORE_COLORS } from './data';
import api from './api';

interface CheckoutPageProps {
  items: { product: Product; quantity: number }[];
  onBack: () => void;
  isWalletConnected: boolean;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ items, onBack,  }) => {
  const [city, setCity] = useState('Київ');
  const [branch, setBranch] = useState('Відділення №1');
  const [network, setNetwork] = useState('TRC20');
  const [crypto, setCrypto] = useState('USDT');

  // Нові стани для обробки оплати
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotalUSDT = items.reduce((sum, item) => sum + item.product.priceUSDT * item.quantity, 0);
  const subtotalUAH = items.reduce((sum, item) => sum + item.product.priceUAH * item.quantity, 0);

  const networks = ['TRC20', 'ERC20', 'Polygon', 'BEP20'];
  const cryptoOptions = [
    { id: 'USDT', name: 'USDT', amount: subtotalUSDT.toFixed(2) },
    { id: 'USDC', name: 'USDC', amount: subtotalUSDT.toFixed(2) },
    { id: 'BTC', name: 'BTC', amount: (subtotalUSDT / 65000).toFixed(6) },
    { id: 'ETH', name: 'ETH', amount: (subtotalUSDT / 3500).toFixed(4) },
  ];

  const cities = ['Київ', 'Львів', 'Одеса', 'Дніпро', 'Харків'];
  const branches = ['Відділення №1', 'Відділення №2', 'Поштомат №150'];

  // Функція відправки замовлення на бекенд
  const handlePayment = async () => {
    try {
      setIsProcessing(true);

      // Формуємо об'єкт замовлення так, як його чекатиме бекенд
      const orderPayload = {
        city: city,
        branch: branch,
        cryptoNetwork: network,
        cryptoCurrency: crypto,
        totalAmount: subtotalUSDT,
        // Передаємо масив товарів (їх ID та кількість)
        orderItems: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          priceAtPurchase: item.product.priceUSDT
        }))
      };

      // Відправляємо POST-запит на створення замовлення
      // (Переконайся, що такий ендпоінт є на бекенді!)
      await api.post('/api/orders', orderPayload);

      // Імітуємо невеличку затримку транзакції блокчейну для візуалу
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
      }, 1500);

    } catch (error) {
      console.error("Помилка при оформленні замовлення:", error);
      alert("Виникла помилка. Можливо, ендпоінт /api/orders ще не створений на бекенді.");
      setIsProcessing(false);
    }
  };

  // ЕКРАН УСПІШНОЇ ОПЛАТИ
  if (isSuccess) {
    return (
        <div className="min-h-screen bg-[#F8F9FE] flex items-center justify-center p-6">
          <div className="bg-white rounded-[32px] p-12 max-w-lg w-full text-center shadow-xl border border-gray-100">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">Оплата успішна!</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Ваша транзакція в мережі {network} підтверджена. Смарт-контракт зафіксував замовлення. Ми вже збираємо ваші товари для відправки у {city}.
            </p>
            <button
                onClick={onBack}
                className="w-full bg-purple-600 text-white rounded-2xl py-4 font-black hover:bg-purple-700 transition-colors"
            >
              Повернутися до каталогу
            </button>
          </div>
        </div>
    );
  }

  // СТАНДАРТНИЙ ЕКРАН ОФОРМЛЕННЯ
  return (
      <div className="min-h-screen bg-[#F8F9FE] font-sans pb-20">
        <div className="max-w-[1200px] mx-auto px-6 pt-10">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-purple-600 transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Повернутися до кошика
          </button>

          <div className="flex flex-col lg:flex-row gap-8">

            {/* ЛІВА ЧАСТИНА (Вибір доставки і оплати) */}
            <div className="flex-1 space-y-6">
              {/* ... блок доставки ... */}
              <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-2xl"><MapPin className="w-6 h-6" /></div>
                  <h2 className="text-xl font-black text-gray-900">Доставка Новою Поштою</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase ml-1">Місто</label>
                    <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm font-bold appearance-none cursor-pointer">
                      {cities.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase ml-1">Відділення</label>
                    <select value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm font-bold appearance-none cursor-pointer">
                      {branches.map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* ... блок оплати ... */}
              <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 bg-purple-50 text-purple-600 rounded-2xl"><CreditCard className="w-6 h-6" /></div>
                  <h2 className="text-xl font-black text-gray-900">Спосіб оплати</h2>
                </div>
                <div className="mb-8">
                  <p className="text-sm font-black text-gray-700 mb-4">1. Оберіть мережу</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {networks.map(net => (
                        <button key={net} onClick={() => setNetwork(net)} className={`py-4 rounded-2xl border-2 font-bold text-sm ${network === net ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-50 text-gray-400 hover:border-gray-200'}`}>{net}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-black text-gray-700 mb-4">2. Оберіть валюту</p>
                  <div className="space-y-3">
                    {cryptoOptions.map(opt => (
                        <label key={opt.id} className={`flex items-center justify-between p-5 rounded-2xl border-2 cursor-pointer ${crypto === opt.id ? 'border-purple-600 bg-purple-50/10' : 'border-gray-50 hover:border-gray-200'}`}>
                          <div className="flex items-center gap-4">
                            <input type="radio" name="crypto" checked={crypto === opt.id} onChange={() => setCrypto(opt.id)} className="w-5 h-5 accent-purple-600" />
                            <span className="font-black text-gray-900">{opt.name}</span>
                          </div>
                          <span className="font-mono font-black text-gray-900">{opt.amount} {opt.id}</span>
                        </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ПРАВА ЧАСТИНА (ЧЕК) */}
            <div className="w-full lg:w-[400px]">
              <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm sticky top-24">
                <h3 className="font-black text-gray-900 text-lg mb-8">Ваше замовлення</h3>
                <div className="space-y-5 mb-8 border-b border-gray-50 pb-8">
                  {items.map(item => (
                      <div key={item.product.id} className="flex gap-4 items-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shrink-0">
                          <img src={item.product.image} className="w-full h-full object-cover" alt="" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug">{item.product.title}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-black text-white ${STORE_COLORS[item.product.store] || 'bg-gray-500'}`}>{item.product.store}</span>
                            <span className="text-xs font-bold text-gray-400">x{item.quantity}</span>
                          </div>
                        </div>
                      </div>
                  ))}
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-end pt-2">
                    <span className="text-xl font-black text-gray-900">До сплати</span>
                    <div className="text-right">
                      <div className="text-3xl font-black text-purple-700">{subtotalUSDT.toLocaleString()} USDT</div>
                      <div className="text-sm font-bold text-gray-400">≈ {subtotalUAH.toLocaleString()} ₴</div>
                    </div>
                  </div>
                </div>

                {/* КНОПКА ОПЛАТИ З АНІМАЦІЄЮ ЗАВАНТАЖЕННЯ */}
                <button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className={`w-full text-white rounded-2xl py-5 font-black shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 ${isProcessing ? 'bg-purple-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-purple-700 shadow-purple-200'}`}
                >
                  {isProcessing ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                      <><Wallet className="w-6 h-6" /> Сплатити {crypto}</>
                  )}
                </button>

                <div className="bg-blue-50/50 rounded-2xl p-5 mt-6 flex gap-4 border border-blue-100">
                  <Timer className="w-6 h-6 text-blue-600 shrink-0" />
                  <p className="text-[11px] text-blue-600 leading-relaxed font-medium">Курс зафіксовано на 15 хв. Смарт-контракт гарантує безпеку коштів.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
  );
};