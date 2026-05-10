import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Star, Zap, TrendingUp, Wallet, User } from 'lucide-react';
import { type Product, STORE_COLORS } from './data';
import api from './api';

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onOpenAccount: () => void;
  isWalletConnected: boolean;
  onProductClick: (product: Product) => void;
  cartItemCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: () => void;
}

// Тип для історії цін з бекенду
interface PriceHistoryItem {
  id: number;
  priceUSDT: number;
  date: string;
}

export const ProductPage: React.FC<ProductPageProps> = ({
                                                          product, onBack, onOpenAccount, isWalletConnected, cartItemCount, onOpenCart, onAddToCart, onBuyNow
                                                        }) => {
  const [activeImage, setActiveImage] = useState(product.image);
  const [priceHistory, setPriceHistory] = useState<PriceHistoryItem[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  // Завантажуємо історію цін для цього конкретного товару
  useEffect(() => {
    const fetchPriceHistory = async () => {
      try {
        setIsLoadingHistory(true);
        // Робимо запит на бекенд (переконайся, що такий ендпоінт існує)
        const response = await api.get(`/api/products/${product.id}/price-history`);
        setPriceHistory(response.data);
      } catch (error) {
        console.error("Помилка завантаження історії цін:", error);
        // Якщо ендпоінт ще не готовий, покажемо тестові дані для візуалу
        setPriceHistory([
          { id: 1, priceUSDT: product.priceUSDT + 50, date: '2024-03-01' },
          { id: 2, priceUSDT: product.priceUSDT + 20, date: '2024-04-15' },
          { id: 3, priceUSDT: product.priceUSDT, date: '2024-05-10' }
        ]);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    fetchPriceHistory();
    // Скидаємо картинку, якщо товар змінився
    setActiveImage(product.image);
  }, [product.id, product.priceUSDT]);

  return (
      <div className="min-h-screen bg-[#F8F9FE] font-sans pb-20">

        {/* ХЕДЕР (такий самий як в каталозі) */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
          <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
            <div className="flex items-center gap-2 font-bold text-xl text-purple-700">
              <Wallet className="text-blue-600" /> CryptoShop
            </div>
            <div className="flex items-center gap-4">
              {isWalletConnected ? (
                  <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-mono font-bold text-blue-700">Підключено</span>
                  </div>
              ) : (
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700">Підключити гаманець</button>
              )}
              <button onClick={onOpenAccount} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"><User className="w-5 h-5" /></button>
              <button onClick={onOpenCart} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-purple-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{cartItemCount}</span>}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-[1200px] mx-auto px-6 pt-10">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-purple-600 transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> До каталогу
          </button>

          <div className="bg-white rounded-[32px] p-8 lg:p-12 border border-gray-100 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-12">

              {/* ЛІВА ЧАСТИНА: Картинка */}
              <div className="w-full lg:w-1/2 flex flex-col gap-4">
                <div className="aspect-square bg-gray-50 rounded-[32px] overflow-hidden border border-gray-100 flex items-center justify-center p-8 relative">
                <span className={`absolute top-6 left-6 px-3 py-1.5 rounded-lg text-xs font-black text-white ${STORE_COLORS[product.store] || 'bg-gray-500'}`}>
                  {product.store}
                </span>
                  <img src={activeImage} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
              </div>

              {/* ПРАВА ЧАСТИНА: Інформація */}
              <div className="w-full lg:w-1/2 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">{product.category}</span>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-gray-700">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {product.rating} ({product.reviews} відгуків)
                  </div>
                </div>

                <h1 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-6">{product.title}</h1>

                <div className="bg-gray-50 rounded-3xl p-6 mb-8 border border-gray-100">
                  <div className="flex items-end gap-4 mb-2">
                    <div className="text-4xl font-black text-purple-700">{product.priceUSDT} USDT</div>
                    <div className="text-lg font-bold text-gray-400 mb-1">≈ {product.priceUAH} ₴</div>
                  </div>
                </div>

                <div className="flex gap-4 mb-10">
                  <button onClick={() => onAddToCart(product)} className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-2xl py-5 font-black transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" /> В кошик
                  </button>
                  <button onClick={onBuyNow} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-2xl py-5 font-black shadow-xl shadow-purple-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    <Zap className="w-5 h-5" /> Купити зараз
                  </button>
                </div>

                {/* БЛОК ІСТОРІЇ ЦІН */}
                <div className="mt-auto border-t border-gray-100 pt-8">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" /> Історія зміни ціни
                  </h3>

                  {isLoadingHistory ? (
                      <div className="text-sm text-gray-400 font-medium animate-pulse">Завантаження аналітики...</div>
                  ) : (
                      <div className="space-y-3">
                        {priceHistory.map((history, index) => (
                            <div key={history.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                              <span className="text-sm font-bold text-gray-500">{new Date(history.date).toLocaleDateString('uk-UA')}</span>
                              <div className="flex items-center gap-3">
                                <span className="font-black text-gray-900">{history.priceUSDT} USDT</span>
                                {index > 0 && priceHistory[index - 1].priceUSDT > history.priceUSDT ? (
                                    <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded">Знижка</span>
                                ) : null}
                              </div>
                            </div>
                        ))}
                      </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
  );
};