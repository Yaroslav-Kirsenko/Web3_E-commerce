import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, LogOut, ArrowLeft, Settings, ShoppingBag, PlusCircle, PackagePlus } from 'lucide-react';
import api from './api';

interface UserAccountProps {
  onLogout: () => void;
  onBackToCatalog: () => void;
}

export const UserAccount: React.FC<UserAccountProps> = ({ onLogout, onBackToCatalog }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'settings' | 'admin'>('profile');

  const [userData, setUserData] = useState({ name: 'Завантаження...', email: '...', role: 'USER' });

  // Стан для форми створення нового товару
  const [newProduct, setNewProduct] = useState({
    title: '',
    priceUSDT: '',
    priceUAH: '',
    image: '',
    category: 'Електроніка',
    store: 'Rozetka'
  });
  const [adminMessage, setAdminMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/api/auth/me');
        setUserData({
          name: response.data.name || response.data.username || 'Без імені',
          email: response.data.email || 'Немає email',
          role: response.data.role || 'USER'
        });
      } catch (error) {
        console.error("Помилка завантаження профілю:", error);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    onLogout();
  };

  // Функція відправки нового товару на бекенд
  const handleAddProduct = async () => {
    try {
      setAdminMessage('');
      // Згідно з твоїм Gateway, додавання йде через POST /api/products
      await api.post('/api/products', {
        title: newProduct.title,
        priceUSDT: parseFloat(newProduct.priceUSDT),
        priceUAH: parseFloat(newProduct.priceUAH),
        image: newProduct.image,
        category: newProduct.category,
        store: newProduct.store,
        rating: 5.0, // Дефолтні значення для нових товарів
        reviews: 0
      });
      setAdminMessage('✅ Товар успішно додано в каталог!');
      setNewProduct({ title: '', priceUSDT: '', priceUAH: '', image: '', category: 'Електроніка', store: 'Rozetka' });
    } catch (error) {
      console.error("Помилка створення товару:", error);
      setAdminMessage('❌ Помилка. Перевірте консоль або права доступу.');
    }
  };

  return (
      <div className="min-h-screen bg-[#F8F9FE] font-sans pb-20">
        <div className="max-w-[1000px] mx-auto px-6 pt-10">

          <button onClick={onBackToCatalog} className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-purple-600 transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Назад до каталогу
          </button>

          <div className="flex flex-col md:flex-row gap-8">

            {/* ЛІВА ЧАСТИНА: Меню */}
            <div className="w-full md:w-64 shrink-0 space-y-2">
              <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === 'profile' ? 'bg-purple-600 text-white shadow-md shadow-purple-200' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                <User className="w-5 h-5" /> Мій профіль
              </button>
              <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === 'orders' ? 'bg-purple-600 text-white shadow-md shadow-purple-200' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                <ShoppingBag className="w-5 h-5" /> Мої замовлення
              </button>

              {/* СЕКРЕТНА КНОПКА ТІЛЬКИ ДЛЯ АДМІНІВ */}
              {userData.role === 'ROLE_ADMIN' && (
                  <button onClick={() => setActiveTab('admin')} className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === 'admin' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100'}`}>
                    <PackagePlus className="w-5 h-5" /> Додати товар
                  </button>
              )}

              <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === 'settings' ? 'bg-purple-600 text-white shadow-md shadow-purple-200' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                <Settings className="w-5 h-5" /> Налаштування
              </button>

              <div className="pt-6 mt-6 border-t border-gray-200">
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                  <LogOut className="w-5 h-5" /> Вийти з акаунту
                </button>
              </div>
            </div>

            {/* ПРАВА ЧАСТИНА: Контент */}
            <div className="flex-1">
              {activeTab === 'profile' && (
                  <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-6 mb-10 pb-10 border-b border-gray-50">
                      <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                        <User className="w-10 h-10 text-purple-600" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-gray-900 mb-2">{userData.name}</h2>
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
                          <Shield className={`w-4 h-4 ${userData.role === 'ROLE_ADMIN' ? 'text-indigo-500' : 'text-green-500'}`} />
                          Роль: {userData.role === 'ROLE_ADMIN' ? 'Адміністратор' : 'Покупець'}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                        <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase mb-2"><Mail className="w-4 h-4" /> Email адреса</div>
                        <div className="font-bold text-gray-900">{userData.email}</div>
                      </div>
                    </div>
                  </div>
              )}

              {/* ВКЛАДКА АДМІНКИ */}
              {activeTab === 'admin' && (
                  <div className="bg-white rounded-[32px] p-8 border border-indigo-100 shadow-sm">
                    <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
                      <PlusCircle className="w-6 h-6 text-indigo-600" /> Створити новий товар
                    </h2>

                    {adminMessage && (
                        <div className={`p-4 rounded-xl mb-6 font-bold text-sm ${adminMessage.includes('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                          {adminMessage}
                        </div>
                    )}

                    <div className="space-y-5">
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Назва товару</label>
                        <input type="text" value={newProduct.title} onChange={e => setNewProduct({...newProduct, title: e.target.value})} className="w-full mt-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Наприклад: Apple iPhone 15 Pro" />
                      </div>

                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase ml-1">Ціна (USDT)</label>
                          <input type="number" value={newProduct.priceUSDT} onChange={e => setNewProduct({...newProduct, priceUSDT: e.target.value})} className="w-full mt-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="1000" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase ml-1">Ціна (ГРН)</label>
                          <input type="number" value={newProduct.priceUAH} onChange={e => setNewProduct({...newProduct, priceUAH: e.target.value})} className="w-full mt-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="40000" />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">URL Картинки (Посилання)</label>
                        <input type="text" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="w-full mt-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="https://example.com/image.png" />
                      </div>

                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase ml-1">Категорія</label>
                          <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full mt-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer">
                            <option>Електроніка</option>
                            <option>Одяг</option>
                            <option>Крипто-аксесуари</option>
                            <option>Геймінг</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase ml-1">Магазин</label>
                          <select value={newProduct.store} onChange={e => setNewProduct({...newProduct, store: e.target.value})} className="w-full mt-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer">
                            <option>Rozetka</option>
                            <option>Comfy</option>
                            <option>OLX</option>
                          </select>
                        </div>
                      </div>

                      <button onClick={handleAddProduct} className="w-full mt-4 bg-indigo-600 text-white rounded-xl py-4 font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors">
                        Опублікувати товар
                      </button>
                    </div>
                  </div>
              )}

              {/* Інші вкладки... */}
              {activeTab === 'orders' && <div className="bg-white rounded-[32px] p-8 text-center py-20"><ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-4" /><h3 className="text-xl font-bold text-gray-400">У вас ще немає замовлень</h3></div>}
              {activeTab === 'settings' && <div className="bg-white rounded-[32px] p-8 text-center py-20"><Settings className="w-12 h-12 text-gray-200 mx-auto mb-4" /><h3 className="text-xl font-bold text-gray-400">Налаштування скоро з'являться</h3></div>}
            </div>
          </div>
        </div>
      </div>
  );
};