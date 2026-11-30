import React, { useState } from 'react';
import { Star, Plus, Sparkles, ArrowRight } from 'lucide-react';
import {
  CollectionCategory,
  CurrencyConfig,
  Product,
  formatPrice,
} from '../../data/catalog';
import { KALEIDO_VISUALS } from '../../data/kaleidoVisuals';

interface KaleidoCatalogSectionsProps {
  products: Product[];
  currency: CurrencyConfig;
  onOpenProduct: (product: Product, swatchName?: string) => void;
  onAddToCart: (product: Product, swatchName: string, variantName: string) => void;
  onSelectCategory: (cat: CollectionCategory) => void;
}

const SOLITAIRE_ATELIER_SHADES = [
  { name: 'Clear Diamond CZ', hex: '#F3F2EE', note: 'Timeless brilliant white sparkle' },
  { name: 'Olive Peridot', hex: '#7B8A4E', note: 'Signature olive emerald baguette' },
  { name: 'Champagne Citrine', hex: '#DFAC58', note: 'Warm honey amber crystal' },
  { name: 'Blush Morganite', hex: '#E8B8BA', note: 'Delicate pastel rose quartz' },
  { name: 'Sky Topaz', hex: '#88C1DF', note: 'Light-catching icy aquamarine' },
  { name: 'Lavender Tanzanite', hex: '#B9A4D4', note: 'Soft lilac evening shimmer' },
  { name: 'Ruby Garnet', hex: '#A43A46', note: 'Deep wine-red birthstone hue' },
  { name: 'Midnight Onyx', hex: '#262523', note: 'Sleek architectural obsidian cut' },
];

export const KaleidoCatalogSections: React.FC<KaleidoCatalogSectionsProps> = ({
  products,
  currency,
  onOpenProduct,
  onAddToCart,
  onSelectCategory,
}) => {
  const [activeTab, setActiveTab] = useState<'bestsellers' | 'waterproof' | 'under30'>(
    'bestsellers'
  );
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, string>>({});
  const [activeSolitaireShade, setActiveSolitaireShade] = useState(
    SOLITAIRE_ATELIER_SHADES[1]
  );

  const filteredList =
    activeTab === 'waterproof'
      ? products.filter(
          (p) =>
            p.collection.includes('WATERPROOF') ||
            p.fabricMill.includes('WATERPROOF') ||
            p.fabricMill.includes('316L')
        )
      : activeTab === 'under30'
      ? products.filter((p) => p.priceUsd <= 28.5)
      : products;

  const solitaireProduct =
    products.find((p) => p.id === 'kld-solitaire-atelier-ring') || products[2] || products[0];

  return (
    <div className="bg-white text-[#1C1B19]">
      {/* Best Sellers / Recommended For You Showcase */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#8A8279]">
              RECOMMENDED FOR YOU
            </p>
            <h2 className="font-serif-editorial text-[28px] md:text-[34px] text-[#1C1B19] mt-0.5">
              Best Sellers &amp; Daily Staples
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'bestsellers', label: 'All Best Sellers' },
              { id: 'waterproof', label: 'Waterproof PVD' },
              { id: 'under30', label: 'Accessible Picks' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveTab(tab.id as 'bestsellers' | 'waterproof' | 'under30')
                  }
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.1em] font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                    active
                      ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                      : 'bg-white text-[#5C5951] border-[#E3DED5] hover:border-[#1C1B19]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Scroller on Mobile + Clean 4-Column Grid on Desktop */}
        <div className="flex md:grid md:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2">
          {filteredList.slice(0, 8).map((product) => {
            const activeSwatchName =
              selectedSwatches[product.id] || product.swatches[0].name;

            return (
              <article
                key={product.id}
                onClick={() => onOpenProduct(product, activeSwatchName)}
                className="w-[70vw] sm:w-[44vw] md:w-auto shrink-0 snap-start group cursor-pointer flex flex-col"
              >
                <div className="relative bg-[#F5F3EE] aspect-[4/4.4] overflow-hidden p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between z-10">
                    {product.giftBadge ? (
                      <span className="bg-white/95 text-[#1C1B19] text-[9px] uppercase tracking-[0.08em] font-semibold px-2.5 py-1 border border-[#E3DED5]">
                        {product.giftBadge}
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      aria-label={`Quick add ${product.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product, activeSwatchName, product.variants[0]);
                      }}
                      className="w-8 h-8 rounded-full bg-white text-[#1C1B19] border border-[#E3DED5] hover:bg-[#1C1B19] hover:text-white flex items-center justify-center shadow-xs opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="absolute inset-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Product Metadata & Interactive Metal Swatches */}
                <div className="pt-3 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    {product.swatches.slice(0, 4).map((sw) => {
                      const active = activeSwatchName === sw.name;
                      return (
                        <button
                          key={sw.name}
                          type="button"
                          title={sw.name}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSwatches((prev) => ({
                              ...prev,
                              [product.id]: sw.name,
                            }));
                          }}
                          className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                            active
                              ? 'ring-1 ring-[#1C1B19] ring-offset-2 scale-105 border-[#1C1B19]'
                              : 'border-[#CFC9BE]'
                          }`}
                          style={{ backgroundColor: sw.hex }}
                        />
                      );
                    })}
                    {product.extraSwatchesCount > 0 && (
                      <span className="text-[10px] text-[#8A8279]">
                        +{product.extraSwatchesCount}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[13px] font-medium text-[#1C1B19] leading-snug group-hover:underline">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2 text-[12px] tabular-nums">
                      <span className="font-semibold text-[#1C1B19]">
                        {formatPrice(product.priceUsd, currency, true)}
                      </span>
                      {product.compareAtUsd && (
                        <span className="line-through text-[#938C84] text-[11px]">
                          {formatPrice(product.compareAtUsd, currency, true)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-[#6B655E]">
                      <Star className="w-3 h-3 fill-[#B69156] text-[#B69156]" />
                      <span className="tabular-nums">
                        {product.rating?.toFixed(1) || '4.9'} ({product.reviewCount || 120})
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="px-8 py-3 border border-[#1C1B19] text-[10px] uppercase tracking-[0.14em] font-semibold hover:bg-[#1C1B19] hover:text-white transition-colors cursor-pointer"
          >
            SHOP ALL KALEIDO ({products.length} PIECES)
          </button>
        </div>
      </section>

      {/* Full-Width Waterproof Collection Campaign Banner */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#FAF8F5] border border-[#EAE5DC] overflow-hidden">
          <div className="lg:col-span-7 min-h-[280px] sm:min-h-[380px] relative overflow-hidden">
            <img
              src={KALEIDO_VISUALS.heroWaterproof}
              alt="Waterproof 18k gold herringbone chain and dome hoops with droplets"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#B69156] font-semibold">
              BUILT TO LAST, RAIN OR SHINE
            </p>
            <h2 className="font-serif-editorial text-[30px] sm:text-[36px] leading-[1.1] text-[#1C1B19]">
              The Waterproof PVD Collection
            </h2>
            <p className="text-[13px] leading-[1.65] text-[#5C5951]">
              Crafted from medical-grade 316L stainless steel with vacuum-bonded PVD 18K gold. Swim, work out, and shower with enduring mirror shine and zero green skin.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectCategory('Ottomans & footstools')}
                className="px-6 py-3 bg-[#1C1B19] text-white hover:bg-[#B69156] text-[10px] uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer"
              >
                EXPLORE WATERPROOF
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('Side Tables')}
                className="px-6 py-3 border border-[#1C1B19] text-[#1C1B19] hover:bg-[#1C1B19] hover:text-white text-[10px] uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer"
              >
                SHOP BUNDLES
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Up Editorial Feature: Ear Stack Edit + 35-Shade Solitaire Atelier */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Card: Ear Stack Edit */}
          <div className="bg-[#F5F3EE] overflow-hidden flex flex-col">
            <div className="aspect-[16/10] overflow-hidden relative group">
              <img
                src={KALEIDO_VISUALS.earStackEdit}
                alt="Curated 18k gold ear stack with flatbacks and cuff"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 text-[9px] uppercase tracking-[0.12em] font-semibold">
                SENSITIVE SKIN SAFE
              </span>
            </div>

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <h3 className="font-serif-editorial text-[26px] text-[#1C1B19]">
                  The Signature Ear Stack Edit
                </h3>
                <p className="text-[13px] text-[#5C5951] leading-relaxed">
                  Combine internally threaded flatback studs, click-clasp baguette huggies, and no-piercing sculptural ear cuffs for comfortable 24/7 ear styling.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Bean bags')}
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] font-semibold underline underline-offset-4 hover:text-[#B69156] cursor-pointer"
                >
                  <span>SHOP EARRINGS &amp; FLATBACKS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Card: Interactive 35+ Shade Solitaire Atelier */}
          <div className="bg-[#FAF8F5] border border-[#EAE5DC] overflow-hidden flex flex-col">
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src={KALEIDO_VISUALS.prodSolitaireRing}
                alt="Kaleido signature solitaire ring and colored gemstone stacking band"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-[#1C1B19] text-white px-3 py-1 text-[9px] uppercase tracking-[0.12em] font-semibold inline-flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#D6B16A]" />
                35+ GEMSTONE HUES
              </span>
            </div>

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="font-serif-editorial text-[26px] text-[#1C1B19]">
                  Find Your Solitaire Birthstone Shade
                </h3>
                <p className="text-[13px] text-[#5C5951] leading-relaxed">
                  Selected: <strong className="text-[#1C1B19]">{activeSolitaireShade.name}</strong> —{' '}
                  {activeSolitaireShade.note}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {SOLITAIRE_ATELIER_SHADES.map((shade) => {
                    const selected = activeSolitaireShade.name === shade.name;
                    return (
                      <button
                        key={shade.name}
                        type="button"
                        title={shade.name}
                        onClick={() => setActiveSolitaireShade(shade)}
                        className={`w-6 h-6 rounded-full border cursor-pointer transition-transform ${
                          selected
                            ? 'ring-2 ring-[#1C1B19] ring-offset-2 scale-110 border-[#1C1B19]'
                            : 'border-[#CFC9BE] hover:scale-105'
                        }`}
                        style={{ backgroundColor: shade.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(
                      solitaireProduct,
                      activeSolitaireShade.name,
                      solitaireProduct.variants[0]
                    )
                  }
                  className="px-6 py-2.5 bg-[#1C1B19] text-white hover:bg-[#B69156] text-[10px] uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer"
                >
                  ADD {activeSolitaireShade.name.toUpperCase()}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Loungers & Daybeds')}
                  className="text-[10px] uppercase tracking-[0.12em] font-semibold underline underline-offset-4 hover:text-[#B69156] cursor-pointer"
                >
                  EXPLORE ALL RINGS
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
