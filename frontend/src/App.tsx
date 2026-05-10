import  { useState } from 'react';
import { LoginScreen } from './LoginScreen';
import { RegisterScreen } from './RegisterScreen'; // <--- Новий імпорт
import { CatalogPage } from './CatalogPage';
import { UserAccount } from './UserAccount';
import { ProductPage } from './ProductPage';
import { CheckoutPage } from './CheckoutPage';
import type { Product } from './data';
import { Cart, type CartItem } from './Cart';

// Додаємо 'register' у список екранів
type ViewState = 'login' | 'register' | 'catalog' | 'account' | 'product' | 'checkout';

function App() {
  const [view, setView] = useState<ViewState>('login');
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* ЕКРАН ЛОГІНУ */}
      {view === 'login' && (
        <LoginScreen 
          onLogin={() => { setIsWalletConnected(false); setView('catalog'); }} 
          onConnectWallet={() => { setIsWalletConnected(true); setView('catalog'); }} 
          onCreateAccount={() => setView('register')} // <--- Логіка кнопки реєстрації
        />
      )}

      {/* ЕКРАН РЕЄСТРАЦІЇ */}
      {view === 'register' && (
        <RegisterScreen 
          onBackToLogin={() => setView('login')} 
          onRegisterSuccess={() => setView('catalog')} // Після успіху - в каталог
        />
      )}
      
      {/* ЕКРАН КАТАЛОГУ */}
      {view === 'catalog' && (
        <CatalogPage 
          onOpenAccount={() => setView('account')} isWalletConnected={isWalletConnected}
          onProductClick={(p) => { setSelectedProduct(p); setView('product'); }}
          cartItemCount={totalCartItems}
          onOpenCart={() => setIsCartOpen(true)} onAddToCart={handleAddToCart}
        />
      )}

      {/* СТОРІНКА ТОВАРУ */}
      {view === 'product' && selectedProduct && (
        <ProductPage 
          product={selectedProduct} onBack={() => setView('catalog')}
          onOpenAccount={() => setView('account')} isWalletConnected={isWalletConnected}
          onProductClick={(p) => setSelectedProduct(p)} cartItemCount={totalCartItems}
          onOpenCart={() => setIsCartOpen(true)} onAddToCart={handleAddToCart}
          onBuyNow={() => { setCartItems([{ product: selectedProduct, quantity: 1 }]); setView('checkout'); }}
        />
      )}

      {/* СТОРІНКА ОПЛАТИ (CHECKOUT) */}
      {view === 'checkout' && (
        <CheckoutPage 
          items={cartItems} onBack={() => setView('catalog')} 
          isWalletConnected={isWalletConnected} 
        />
      )}
      
      {/* ОСОБИСТИЙ КАБІНЕТ */}
      {view === 'account' && (
        <UserAccount onLogout={() => setView('login')} onBackToCatalog={() => setView('catalog')} />
      )}

      {/* КОШИК */}
      <Cart 
        isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={(id) => setCartItems(prev => prev.filter(i => i.product.id !== id))}
        onCheckout={() => { setIsCartOpen(false); setView('checkout'); }}
      />
    </>
  );
}

export default App;