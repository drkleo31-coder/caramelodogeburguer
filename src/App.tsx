import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { BrandStorySection } from './components/BrandStorySection';
import { MenuCatalogSection } from './components/MenuCatalogSection';
import { ProductCustomizeModal } from './components/ProductCustomizeModal';
import { CartDrawer } from './components/CartDrawer';
import { LocationHoursSection } from './components/LocationHoursSection';
import { Footer } from './components/Footer';
import type { CartItem, CategoryId, MenuItem } from './types/menu';
import {
  addOrMergeCartItem,
  calculateCartTotals,
  formatBRL,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/order';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const { itemCount, subtotal } = calculateCartTotals(cart);

  const handleAddToCart = ({
    item,
    removedIngredients,
    notes,
    quantity,
  }: {
    item: MenuItem;
    removedIngredients: string[];
    notes: string;
    quantity: number;
  }) => {
    setCart((prev) =>
      addOrMergeCartItem(prev, {
        productId: item.id,
        name: item.name,
        categoryLabel: item.categoryLabel,
        unitPrice: item.price,
        quantity,
        removedIngredients,
        notes,
        hasConfirmedDescription: item.hasConfirmedDescription,
      })
    );
    setCustomizingItem(null);
    setCartOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#110D0A] text-[#FAF4EC]">
        <Header cartCount={itemCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <HeroSection />
          <MarqueeRibbon />
          <BrandStorySection
            onSelectCategory={(cat) => setSelectedCategory(cat)}
          />
          <MenuCatalogSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenCustomize={(item) => setCustomizingItem(item)}
          />
          <LocationHoursSection
            onOpenCart={() => setCartOpen(true)}
            cartCount={itemCount}
          />
        </main>

        <Footer />

        {/* Mobile Floating Cart Pill when items > 0 (respects <= 15% sticky height cap) */}
        {itemCount > 0 && !cartOpen && !customizingItem && (
          <div className="fixed bottom-4 left-4 right-4 z-30 md:hidden">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Ver pedido com ${itemCount} itens, total ${formatBRL(subtotal)}`}
              className="flex min-h-[52px] w-full items-center justify-between rounded-2xl bg-[#F59E0B] px-5 py-3 text-sm font-extrabold text-[#110D0A] shadow-2xl shadow-black/60"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  Ver Pedido ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
                </span>
              </span>
              <span className="tabular-nums">{formatBRL(subtotal)}</span>
            </button>
          </div>
        )}

        <ProductCustomizeModal
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          isOpen={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={(cartKey, delta) =>
            setCart((prev) => updateCartItemQuantity(prev, cartKey, delta))
          }
          onRemoveItem={(cartKey) =>
            setCart((prev) => removeCartItem(prev, cartKey))
          }
          onClearCart={() => setCart([])}
        />
      </div>
    </MotionConfig>
  );
}
