/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import {
  VANCE_DEFAULT_CURRENCY,
  CurrencyConfig,
  Product,
  CollectionCategory,
} from './data/catalog';
import { VANCE_PRODUCTS, VANCE_PRODUCT_META } from './data/vanceCatalog';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CartPage } from './components/CartPage';
import { SavedDrawer } from './components/SavedDrawer';
import { ShopifyCheckoutView, CompletedOrder } from './components/ShopifyCheckoutView';
import { InfoModals } from './components/InfoModals';
import { MobileBottomNav } from './components/MobileBottomNav';
import { VanceHeader } from './components/vance/VanceHeader';
import { VanceMegaMenuDrawer } from './components/vance/VanceMegaMenuDrawer';
import { VanceSearchDrawer } from './components/vance/VanceSearchDrawer';
import { VanceHomePage } from './components/vance/VanceHomePage';
import { VanceCollectionPage } from './components/vance/VanceCollectionPage';
import { VanceProductDetailPage } from './components/vance/VanceProductDetailPage';
import { VanceFooter } from './components/vance/VanceFooter';
import { Option2HomePage } from './components/option2/Option2HomePage';
import { DesignOptionSwitcher, DesignOption } from './components/DesignOptionSwitcher';

type PageView = 'home' | 'collection' | 'product' | 'cart' | 'checkout';

export function App() {
  const brandTheme = 'vance' as const;
  const activeProducts = VANCE_PRODUCTS;

  const [designOption, setDesignOption] = useState<DesignOption>('option2');
  const [pageView, setPageView] = useState<PageView>('home');
  const [currency, setCurrency] = useState<CurrencyConfig>(VANCE_DEFAULT_CURRENCY);
  const [activeCollection, setActiveCollection] = useState<CollectionCategory>('All');

  const [selectedProductState, setSelectedProductState] = useState<{
    product: Product;
    swatchName?: string;
  }>(() => ({
    product: VANCE_PRODUCTS[0],
    swatchName: VANCE_PRODUCT_META[VANCE_PRODUCTS[0].id]?.intensity || 'Mild',
  }));

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([
    'dc-lumi',
    'dc-toot-bahrini',
    'dc-mango-tango',
    'dc-red-habanero',
    'dc-wanaseh',
  ]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderNote, setOrderNote] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [vanceMenuOpen, setVanceMenuOpen] = useState(false);
  const [vanceLang, setVanceLang] = useState<'en' | 'ar'>('en');
  const [activeInfoModal, setActiveInfoModal] = useState<
    'trade' | 'account' | 'materials' | null
  >(null);
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navigateToHome = () => {
    setPageView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCollection = (cat: CollectionCategory) => {
    setActiveCollection(cat);
    setPageView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProduct = (product: Product, swatchName?: string) => {
    setSelectedProductState({
      product,
      swatchName:
        swatchName || VANCE_PRODUCT_META[product.id]?.intensity || 'Hot',
    });
    setRecentlyViewedIds((prev) => [
      product.id,
      ...prev.filter((id) => id !== product.id),
    ]);
    setPageView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaveProduct = (productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const upsertCartItem = (
    product: Product,
    intensityName: string,
    sizeName: string,
    quantity = 1
  ) => {
    const key = `${product.id}__${intensityName}__${sizeName}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          swatchName: intensityName,
          variantName: sizeName,
          quantity,
        },
      ];
    });
  };

  const handleAddToCart = (
    product: Product,
    intensityName: string,
    sizeName: string,
    quantity = 1
  ) => {
    upsertCartItem(product, intensityName, sizeName, quantity);
    setCartOpen(true);
  };

  const handleExpressCheckout = (
    product: Product,
    intensityName: string,
    sizeName: string
  ) => {
    upsertCartItem(product, intensityName, sizeName, 1);
    setCartOpen(false);
    setPageView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickAddCompanion = (companion: Product) => {
    const defaultIntensity =
      VANCE_PRODUCT_META[companion.id]?.intensity || 'Hot';
    const defaultSize = companion.variants.includes('150 ml')
      ? '150 ml'
      : companion.variants[0] || '150 ml';
    upsertCartItem(companion, defaultIntensity, defaultSize, 1);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  if (pageView === 'checkout') {
    return (
      <MotionConfig reducedMotion="user">
        <motion.div
          key="checkout-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <ShopifyCheckoutView
            brandTheme={brandTheme}
            items={cartItems}
            orderNote={orderNote}
            currency={currency}
            onBackToStore={() => {
              setPageView('cart');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOrderComplete={(order) => {
              setCompletedOrders((prev) => [order, ...prev]);
              setCartItems([]);
              setOrderNote('');
            }}
          />
        </motion.div>
      </MotionConfig>
    );
  }

  const savedProducts = savedIds
    .map((id) => activeProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={vanceLang === 'ar' ? 'rtl' : 'ltr'}
        className={`min-h-screen pb-[60px] md:pb-0 theme-vance bg-[#FFFFFF] text-[#111111] selection:bg-[#D7191F] selection:text-[#FFFFFF] ${
          vanceLang === 'ar' ? 'font-arabic' : ''
        }`}
      >
        <VanceHeader
          isHomeOverlay={pageView === 'home'}
          cartCount={totalCartCount}
          savedCount={savedIds.length}
          currency={currency}
          lang={vanceLang}
          onToggleLang={() => setVanceLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onChangeCurrency={setCurrency}
          onNavigateHome={navigateToHome}
          onNavigateCollection={navigateToCollection}
          onOpenMenu={() => setVanceMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSaved={() => setSavedOpen(true)}
          onOpenAccount={() => setActiveInfoModal('account')}
          onOpenCart={() => setCartOpen(true)}
          onOpenStoreLocator={() => setActiveInfoModal('trade')}
        />

        <AnimatePresence mode="wait">
          {pageView === 'home' && (
            <motion.main
              key={`view-home-${designOption}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {designOption === 'option2' ? (
                <Option2HomePage
                  products={VANCE_PRODUCTS}
                  currency={currency}
                  lang={vanceLang}
                  savedIds={savedIds}
                  onToggleSave={toggleSaveProduct}
                  onSelectProduct={navigateToProduct}
                  onSelectCollection={navigateToCollection}
                  onAddToCart={handleAddToCart}
                  onExpressCheckout={handleExpressCheckout}
                  onOpenModal={(m) => setActiveInfoModal(m)}
                />
              ) : (
                <VanceHomePage
                  products={VANCE_PRODUCTS}
                  currency={currency}
                  lang={vanceLang}
                  savedIds={savedIds}
                  onToggleSave={toggleSaveProduct}
                  onSelectProduct={navigateToProduct}
                  onSelectCollection={navigateToCollection}
                  onAddToCart={handleAddToCart}
                  onExpressCheckout={handleExpressCheckout}
                  onOpenModal={(m) => setActiveInfoModal(m)}
                />
              )}
            </motion.main>
          )}

          {pageView === 'collection' && (
            <motion.main
              key={`view-collection-vance-${activeCollection}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <VanceCollectionPage
                category={activeCollection}
                products={VANCE_PRODUCTS}
                currency={currency}
                lang={vanceLang}
                savedIds={savedIds}
                onToggleSave={toggleSaveProduct}
                onSelectProduct={navigateToProduct}
                onSelectCategory={navigateToCollection}
                onAddToCart={handleAddToCart}
                onExpressCheckout={handleExpressCheckout}
                onOpenModal={(m) => setActiveInfoModal(m)}
              />
            </motion.main>
          )}

          {pageView === 'product' && (
            <motion.main
              key={`view-product-vance-${selectedProductState.product.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <VanceProductDetailPage
                product={selectedProductState.product}
                products={VANCE_PRODUCTS}
                initialSwatchName={selectedProductState.swatchName}
                currency={currency}
                lang={vanceLang}
                savedIds={savedIds}
                recentlyViewedIds={recentlyViewedIds}
                onToggleSave={toggleSaveProduct}
                onAddToCart={handleAddToCart}
                onExpressCheckout={handleExpressCheckout}
                onSelectProduct={navigateToProduct}
                onSelectCollection={navigateToCollection}
                onOpenModal={(m) => setActiveInfoModal(m)}
              />
            </motion.main>
          )}

          {pageView === 'cart' && (
            <motion.main
              key="view-cart-vance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <CartPage
                brandTheme={brandTheme}
                products={activeProducts}
                items={cartItems}
                orderNote={orderNote}
                onChangeOrderNote={setOrderNote}
                currency={currency}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onQuickAddCompanion={handleQuickAddCompanion}
                onProceedToCheckout={() => {
                  setPageView('checkout');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNavigateCollection={navigateToCollection}
              />
            </motion.main>
          )}
        </AnimatePresence>

        {pageView === 'cart' && (
          <VanceFooter
            lang={vanceLang}
            onSelectCategory={navigateToCollection}
            onOpenModal={(m) => setActiveInfoModal(m)}
          />
        )}

        <CartDrawer
          brandTheme={brandTheme}
          products={activeProducts}
          open={cartOpen}
          items={cartItems}
          currency={currency}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onQuickAddCompanion={handleQuickAddCompanion}
          onViewCartPage={() => {
            setPageView('cart');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onProceedToCheckout={() => {
            setCartOpen(false);
            setPageView('checkout');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateCollection={navigateToCollection}
        />

        <SavedDrawer
          brandTheme={brandTheme}
          open={savedOpen}
          savedProducts={savedProducts}
          currency={currency}
          onClose={() => setSavedOpen(false)}
          onRemoveSaved={toggleSaveProduct}
          onOpenProduct={(p) =>
            navigateToProduct(
              p,
              VANCE_PRODUCT_META[p.id]?.intensity || 'Hot'
            )
          }
          onAddToCart={(p) =>
            handleAddToCart(
              p,
              VANCE_PRODUCT_META[p.id]?.intensity || 'Hot',
              p.variants.includes('150 ml') ? '150 ml' : p.variants[0] || '150 ml',
              1
            )
          }
        />

        <VanceMegaMenuDrawer
          open={vanceMenuOpen}
          lang={vanceLang}
          products={VANCE_PRODUCTS}
          currency={currency}
          onClose={() => setVanceMenuOpen(false)}
          onNavigateCollection={navigateToCollection}
          onSelectProduct={(p) =>
            navigateToProduct(
              p,
              VANCE_PRODUCT_META[p.id]?.intensity || 'Hot'
            )
          }
        />

        <VanceSearchDrawer
          open={searchOpen}
          lang={vanceLang}
          products={VANCE_PRODUCTS}
          recentlyViewedIds={recentlyViewedIds}
          currency={currency}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={(p) =>
            navigateToProduct(
              p,
              VANCE_PRODUCT_META[p.id]?.intensity || 'Hot'
            )
          }
          onNavigateCollection={navigateToCollection}
        />

        <InfoModals
          brandTheme={brandTheme}
          activeModal={activeInfoModal}
          orders={completedOrders}
          onClose={() => setActiveInfoModal(null)}
        />

        <MobileBottomNav
          brandTheme={brandTheme}
          activeView={pageView}
          searchOpen={searchOpen}
          savedOpen={savedOpen}
          cartOpen={cartOpen}
          cartCount={totalCartCount}
          savedCount={savedIds.length}
          currency={currency}
          onChangeCurrency={setCurrency}
          onNavigateHome={navigateToHome}
          onNavigateCollection={navigateToCollection}
          onNavigateAbout={() => setActiveInfoModal('materials')}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSaved={() => setSavedOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          onOpenModal={(m) => setActiveInfoModal(m)}
        />

        <DesignOptionSwitcher
          activeOption={designOption}
          onChange={setDesignOption}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
