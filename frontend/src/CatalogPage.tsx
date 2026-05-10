import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingCart, Star, Wallet, User } from 'lucide-react';
import { type Product, STORE_COLORS } from './data';
import api from './api'; // Підключаємо наш API клієнт

interface CatalogPageProps {
  onOpenAccount: () => void;
  isWalletConnected: boolean;
  onProductClick: (product: Product) => void;
  cartItemCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
                                                          onOpenAccount, isWalletConnected, onProductClick, cartItemCount, onOpenCart, onAddToCart
                                                        }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Всі товари');

  // Додаємо стан для реальних товарів з бекенду
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['Всі товари', 'Електроніка', 'Одяг', 'Крипто-аксесуари', 'Геймінг'];

  // Завантажуємо товари при старті сторінки
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        // Робимо GET-запит на твій Catalog-Service через Gateway
        const response = await api.get('/api/products');
        setProducts(response.data); // Зберігаємо товари в стан
      } catch (error) {
        console.error("Помилка завантаження товарів:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []); // Порожній масив означає "виконати 1 раз при старті"

  // Фільтруємо вже реальні товари (замість MOCK_PRODUCTS)
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Всі товари' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
      <div className="min-h-screen bg-[#F8F9FE] font-sans pb-20">
        {/* ХЕДЕР (залишається без змін) */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
          <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
            <div className="flex items-center gap-2 font-bold text-xl text-purple-700">
              <Wallet className="text-blue-600" /> CryptoShop
            </div>

            <div className="flex-1 max-w-2xl relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                  type="text"
                  placeholder="Шукати товари (Rozetka, Comfy, OLX)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-transparent focus:border-purple-200 focus:bg-white rounded-full pl-12 pr-4 py-2.5 text-sm outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-4">
              {isWalletConnected ? (
                  <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-mono font-bold text-blue-700">0x71...4a2b</span>
                  </div>
              ) : (
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors">
                    Підключити гаманець
                  </button>
              )}
              <button onClick={onOpenAccount} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button onClick={onOpenCart} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-purple-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
                )}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-[1600px] mx-auto px-6 pt-8 flex gap-8">
          {/* САЙДБАР (залишається без змін) */}
          <aside className="w-64 hidden lg:block shrink-0">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 sticky top-24 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-purple-600" /> Категорії
              </h3>
              <div className="space-y-1">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                            selectedCategory === cat
                                ? 'bg-purple-50 text-purple-700 font-bold'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                    >
                      {cat}
                    </button>
                ))}
              </div>
            </div>
          </aside>

          {/* СІТКА ТОВАРІВ */}
          <main className="flex-1">
            {isLoading ? (
                <div className="flex flex-col items-center justify-center h-64">
                  <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-500 font-medium">Завантажуємо товари з Web3...</p>
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                  <ShoppingCart className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-400">Товарів не знайдено</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map(product => (
                      <div key={product.id} className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full cursor-pointer relative overflow-hidden">

                        {/* ... ВЕСЬ КОД КАРТКИ ТОВАРУ ЗАЛИШАЄТЬСЯ ТАКИМ ЖЕ ... */}
                        <div onClick={() => onProductClick(product)}>
                          <div className="relative aspect-square mb-4 rounded-2xl overflow-hidden bg-gray-50">
                            <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <span className={`absolute top-3 left-3 px-2 py-1 rounded text-[10px] font-black text-white ${STORE_COLORS[product.store] || 'bg-gray-500'}`}>
                        {product.store}
                      </span>
                          </div>

                          <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 leading-snug group-hover:text-purple-700 transition-colors">
                            {product.title}
                          </h3>

                          <div className="flex items-center gap-1.5 mb-4">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-bold text-gray-700">{product.rating}</span>
                            <span className="text-[10px] text-gray-400">({product.reviews})</span>
                          </div>
                        </div>

                        <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-50">
                          <div>
                            <div className="text-lg font-black text-purple-700">{product.priceUSDT} USDT</div>
                            <div className="text-[11px] text-gray-400 font-bold">≈ {product.priceUAH} ₴</div>
                          </div>
                          <button
                              onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                              className="w-10 h-10 bg-gray-50 hover:bg-purple-600 hover:text-white rounded-xl flex items-center justify-center transition-colors text-gray-400"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                  ))}
                </div>
            )}
          </main>
        </div>
      </div>
  );
};