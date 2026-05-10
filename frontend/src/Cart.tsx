import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { type Product, STORE_COLORS } from './data';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void; // <--- Додано цей зв'язок
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  if (!isOpen) return null;

  const totalUSDT = items.reduce((sum, item) => sum + item.product.priceUSDT * item.quantity, 0);
  const totalUAH = items.reduce((sum, item) => sum + item.product.priceUAH * item.quantity, 0);

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[60]" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-white shadow-2xl z-[70] flex flex-col font-sans">
        
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg text-gray-900">
            <ShoppingBag className="w-5 h-5" /> Кошик ({items.length})
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50/30">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <ShoppingBag className="w-12 h-12 text-gray-200 mb-4" />
              <h3 className="text-lg font-bold text-gray-400">Ваш кошик порожній</h3>
            </div>
          ) : (
            <div className="p-6 space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-4 shadow-sm">
                  <img src={item.product.image} className="w-20 h-20 rounded-xl object-cover" alt="" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm mb-1">{item.product.title}</h4>
                    <div className="text-sm font-bold text-purple-700">{item.product.priceUSDT.toLocaleString()} USDT</div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-2 py-1">
                        <button onClick={() => onUpdateQuantity(item.product.id, -1)}><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.product.id, 1)}><Plus className="w-3 h-3" /></button>
                      </div>
                      <button onClick={() => onRemoveItem(item.product.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t bg-white">
            <div className="flex justify-between items-end mb-6">
              <span className="font-bold text-gray-500">Разом</span>
              <div className="text-right">
                <div className="text-2xl font-black text-gray-900">{totalUSDT.toLocaleString()} USDT</div>
                <div className="text-sm text-gray-400 font-medium">≈ {totalUAH.toLocaleString()} ₴</div>
              </div>
            </div>
            <button 
              onClick={onCheckout} // <--- КНОПКА ТЕПЕР ПРАЦЮЄ
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-bold shadow-lg shadow-blue-600/20"
            >
              Перейти до оплати
            </button>
          </div>
        )}
      </div>
    </>
  );
};