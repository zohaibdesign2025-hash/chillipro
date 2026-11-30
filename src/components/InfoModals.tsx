import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { CompletedOrder } from './ShopifyCheckoutView';
import { formatPrice } from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';

interface InfoModalsProps {
  brandTheme?: BrandTheme;
  activeModal: 'trade' | 'account' | 'materials' | null;
  orders: CompletedOrder[];
  onClose: () => void;
}

const MATERIAL_MILLS = [
  {
    name: 'Ostuni by Mokum®',
    origin: 'Italy · Marine Bouclé',
    desc: 'Heavy-textured tactile outdoor bouclé engineered with solution-dyed acrylic yarns for indoor softness and exterior weather resilience.',
    swatches: ['#E4DDD1', '#DED6C8', '#63605A', '#28415C'],
  },
  {
    name: 'Source by Sunbrella®',
    origin: 'France / USA · Performance Linen',
    desc: 'Breathable woven linen aesthetic rated for extreme UV exposure, saltwater environments, and effortless stain release.',
    swatches: ['#CFC5B5', '#9E978B', '#88948C', '#262523'],
  },
  {
    name: 'Grounded by James Dunlop®',
    origin: 'New Zealand · Architectural Weave',
    desc: 'Mélange earth-toned upholstery designed to harmonize with travertine, timber decking, and coastal plaster architecture.',
    swatches: ['#A39686', '#7A8474', '#2E2D2B', '#DFD6C7'],
  },
  {
    name: 'FSC Kwila Hardwood & 316 Stainless',
    origin: 'Sustainably Harvested Structural Core',
    desc: 'Dense, naturally weather-resistant timber finished in penetrating marine oils and joined with marine-grade 316 stainless fittings.',
    swatches: ['#7C583B', '#5A412C', '#9D8E7B', '#484646'],
  },
];

const AC_CLINICAL_ACTIVES = [
  {
    name: '8,000mg Hydrolysed Marine Peptides',
    origin: 'Type 1 Collagen · <2,000 Daltons',
    desc: 'Enzymatically hydrolysed from sustainably caught marine fish for rapid systemic absorption and fibroblast stimulation.',
    swatches: ['#F7E500', '#FFE600', '#FCEB5A', '#EBD100'],
  },
  {
    name: 'Vitamin C (L-Ascorbic Acid)',
    origin: 'Cofactor · Normal Collagen Synthesis',
    desc: 'Essential antioxidant paired into every daily sachet to protect skin cells from oxidative stress and power natural collagen assembly.',
    swatches: ['#F97316', '#FBBF24', '#FB923C', '#FEF08A'],
  },
  {
    name: 'Hyaluronic Acid & Electrolytes',
    origin: 'Hydrate 2 Glow™ · Deep Skin Hydration',
    desc: 'Restores intracellular hydration while magnesium, potassium, and sodium keep energy sharp.',
    swatches: ['#4AC5E2', '#87DFF3', '#A6EAFA', '#0E7490'],
  },
  {
    name: 'Matrixyl® 3000 & Trichologist Complex',
    origin: 'Deep Lift® Topical Skincare & Haircare',
    desc: 'Tested in independent UK clinical trials with 130 women and 30,000+ dermal measurements.',
    swatches: ['#FFFFFF', '#F7E500', '#111111', '#D4D4D4'],
  },
];

const KALEIDO_MATERIALS_LIST = [
  {
    name: 'Triple-Plated 18K Gold & Rhodium',
    origin: 'Hypoallergenic Core · Nickel-Safe',
    desc: 'Reinforced triple-layer plating over eco-brass with a protective anti-tarnish finish engineered for sensitive ears.',
    swatches: ['#D6B16A', '#D8D8D8', '#DFA895', '#B69156'],
  },
  {
    name: 'Waterproof 316L Surgical Steel PVD',
    origin: 'Vacuum Bonded · Rain, Sweat & Shower Safe',
    desc: 'Medical-grade stainless steel bonded with 18K gold via Physical Vapor Deposition for zero discoloration in tropical humidity.',
    swatches: ['#DFAC58', '#C69F59', '#E6E2D8', '#1C1B19'],
  },
  {
    name: '5A Optical Cubic Zirconia (35+ Shades)',
    origin: 'Precision Cut · Solitaire Bar Atelier',
    desc: 'Hand-selected crystal shades spanning Clear Diamond, Olive Peridot, Champagne Citrine, Sky Topaz, and Blush Morganite.',
    swatches: ['#F3F2EE', '#7B8A4E', '#88C1DF', '#E8B8BA'],
  },
  {
    name: 'Singapore Boutiques · ION & Wisma Atria',
    origin: '5 Islandwide Flagships',
    desc: 'Experience full ear-stacking styling bars and complimentary cleaning at ION Orchard #B2-68, Wisma Atria #B1-54, Bugis Junction, VivoCity & Tampines Mall.',
    swatches: ['#FAF8F5', '#F5F3EE', '#B69156', '#1C1B19'],
  },
];

const VANCE_MATERIALS_LIST = [
  {
    name: 'Authentic Bahraini Sauces — Lumi to Cayenne',
    origin: 'Small-Batch Craft · Bahrain',
    desc: 'From tangy Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, and Tamr Hindi (Mild) to Cayenne, Red Habanero, Ghost & Volcano — heat never hides flavor.',
    swatches: ['#C9A24B', '#D7191F', '#FF5A1F', '#141010'],
  },
  {
    name: 'Wanaseh, Ala Kyfik & Maabooch Shagra',
    origin: 'Red-Lid Artisan Jars · Bahrain',
    desc: 'Briny Wanaseh crushed chili olives, chunky Ala Kyfik spiced relish, and fiery Maabooch Shagra crafted for grilled meats, shawarma, and eggs.',
    swatches: ['#5D6E3A', '#9E0F14', '#D7191F', '#FFF8F2'],
  },
  {
    name: 'The Doctor’s Story & Recipes',
    origin: 'Flavor Is the Best Medicine',
    desc: 'Drizzle Lumi over machboos, Tamr Hindi in shawarma wraps, Piri Piri on charcoal chicken, or Maabooch Shagra alongside morning eggs.',
    swatches: ['#D7191F', '#C9A24B', '#141010', '#FFF8F2'],
  },
  {
    name: 'Bahrain Stockists & Fast Delivery',
    origin: 'Manama · Riffa · Muharraq · Saar',
    desc: 'Delivered fast across Bahrain, or visit our counters in Seef District, Adliya Block 338, and Riffa Views. Mobile: +973 37727227 · Landline: +973 77989999.',
    swatches: ['#D7191F', '#9E0F14', '#141010', '#C9A24B'],
  },
];

export const InfoModals: React.FC<InfoModalsProps> = ({
  brandTheme = 'kora',
  activeModal,
  orders,
  onClose,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const isVance = brandTheme === 'vance';
  const isChilli = isVance || brandTheme === 'kora';
  const showDecimals = isAc || isKaleido;
  const [tradeSubmitted, setTradeSubmitted] = useState(false);
  const [accountEmail, setAccountEmail] = useState('');
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  if (!activeModal) return null;

  const listItems = isAc
    ? AC_CLINICAL_ACTIVES
    : isKaleido
    ? KALEIDO_MATERIALS_LIST
    : isChilli
    ? VANCE_MATERIALS_LIST
    : MATERIAL_MILLS;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className={`text-[#000000] max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 relative ${
          isAc
            ? 'bg-[#FFFFFF] border-t-4 border-[#F7E500]'
            : isVance
            ? 'bg-[#FFFFFF] border-t-4 border-[#D7191F]'
            : isKaleido
            ? 'bg-[#FAF8F5] border-t-4 border-[#B69156]'
            : 'bg-[#FBF7EF]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 p-2 text-[#5C5951] hover:text-[#000000] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {activeModal === 'materials' && (
          <div className="space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#D7191F]">
                {isAc
                  ? 'CLINICAL TRIAL & INGREDIENTS'
                  : isChilli
                  ? "THE DOCTOR'S STORY & CRAFT"
                  : isKaleido
                  ? 'THE KALEIDO STANDARD'
                  : 'MATERIAL LIBRARY'}
              </p>
              <h2
                className={`mt-2 text-[28px] md:text-[34px] ${
                  isAc || isKaleido
                    ? 'font-serif-editorial italic'
                    : isVance
                    ? 'font-serif-editorial'
                    : 'font-normal tracking-[-0.02em]'
                }`}
              >
                {isAc
                  ? 'Clinically Proven Peptide Science'
                  : isChilli
                  ? 'Flavor Is the Best Medicine'
                  : isKaleido
                  ? 'Hypoallergenic Metals & 5A Crystals'
                  : 'Performance Textiles & Timber'}
              </h2>
              <p className="mt-2 text-[14px] text-[#5C5951] max-w-xl leading-[1.6]">
                {isAc
                  ? 'Validated in the world’s largest double-blind, placebo-controlled collagen clinical study with 130 women over 12 weeks.'
                  : isChilli
                  ? 'Dr. Chilli started in Bahrain with a simple belief: heat should never hide flavor. Every bottle is crafted with real chillies, bold spices, and obsession.'
                  : isKaleido
                  ? 'Every Kaleido piece is designed in Singapore for everyday comfort—combining nickel-free metals, PVD waterproofing, and boutique craft.'
                  : 'Every silhouette is crafted in small batches.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {listItems.map((mill) => (
                <div
                  key={mill.name}
                  className={`p-5 space-y-3 ${
                    isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                  }`}
                >
                  <div>
                    <h3 className="text-[16px] font-medium text-[#262525]">{mill.name}</h3>
                    <p className="text-[11px] uppercase tracking-[0.05em] text-[#5C5951]">
                      {mill.origin}
                    </p>
                  </div>
                  <p className="text-[13px] leading-[1.6] text-[#5C5951]">{mill.desc}</p>
                  <div className="flex items-center gap-2 pt-1">
                    {mill.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-5 h-5 rounded-full border border-[#D7D4CF]"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeModal === 'trade' && (
          <div className="space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#D7191F]">
                {isAc
                  ? 'CLINIC & SALON STOCKISTS'
                  : isChilli
                  ? 'BAHRAIN STOCKISTS & WHOLESALE'
                  : isKaleido
                  ? 'SINGAPORE BOUTIQUES & GIFTING'
                  : 'TRADE & HOSPITALITY PROGRAM'}
              </p>
              <h2
                className={`mt-2 text-[28px] md:text-[34px] ${
                  isAc || isKaleido
                    ? 'font-serif-editorial italic'
                    : isVance
                    ? 'font-serif-editorial'
                    : 'font-normal tracking-[-0.02em]'
                }`}
              >
                {isAc
                  ? 'Partner with Absolute Collagen'
                  : isChilli
                  ? 'Find Dr. Chilli in Bahrain'
                  : isKaleido
                  ? 'Corporate & Bridal Gifting'
                  : 'Partner with us'}
              </h2>
              <p className="mt-2 text-[14px] text-[#5C5951] leading-[1.6]">
                {isAc
                  ? 'We partner with aesthetic clinics, trichologists, and wellness spas across the UK and Europe.'
                  : isChilli
                  ? 'Find Dr. Chilli across Manama, Seef, Adliya, and Riffa, or inquire below for Bahrain restaurant supply, events, and corporate gift boxes.'
                  : isKaleido
                  ? 'Curate bespoke bridesmaid sets, corporate gift boxes, or book a private ear-stacking appointment at ION Orchard (#B2-68) or Wisma Atria (#B1-54).'
                  : 'Wholesale & stockist inquiries.'}
              </p>
              {isChilli && (
                <div className="mt-4 p-4 bg-[#F6F6F6] border border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px] text-[#111111]">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.06em] text-[#5C5951]">Mobile</p>
                    <a
                      href="tel:+97337727227"
                      dir="ltr"
                      className="font-medium tabular-nums hover:underline"
                    >
                      +973 37727227
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.06em] text-[#5C5951]">Landline</p>
                    <a
                      href="tel:+97377989999"
                      dir="ltr"
                      className="font-medium tabular-nums hover:underline"
                    >
                      +973 77989999
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.06em] text-[#5C5951]">Email</p>
                    <a href="mailto:hello@drchilli.bh" className="font-medium hover:underline">
                      hello@drchilli.bh
                    </a>
                  </div>
                </div>
              )}
            </div>

            {tradeSubmitted ? (
              <div
                className={`p-6 flex items-center gap-3 text-[14px] ${
                  isAc ? 'bg-[#F7E500]/30' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                }`}
              >
                <Check className="w-5 h-5 text-[#000000]" />
                <span>
                  Your request has been received. Our concierge team will respond within 24 hours.
                </span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setTradeSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className={`px-3.5 py-2.5 border border-[#D7D4CF] text-[14px] focus:outline-none focus:border-[#000000] ${
                      isAc ? 'bg-[#F4F4F4]' : isKaleido || isVance ? 'bg-[#FFFFFF]' : 'bg-[#F3F0EA]'
                    }`}
                  />
                  <input
                    type="text"
                    required
                    placeholder={
                      isChilli
                        ? 'Area in Bahrain / Restaurant Name'
                        : isKaleido
                        ? 'Occasion / Boutique Location'
                        : 'Clinic / Business Name'
                    }
                    className={`px-3.5 py-2.5 border border-[#D7D4CF] text-[14px] focus:outline-none focus:border-[#000000] ${
                      isAc ? 'bg-[#F4F4F4]' : isKaleido || isVance ? 'bg-[#FFFFFF]' : 'bg-[#F3F0EA]'
                    }`}
                  />
                </div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className={`w-full px-3.5 py-2.5 border border-[#D7D4CF] text-[14px] focus:outline-none focus:border-[#000000] ${
                    isAc ? 'bg-[#F4F4F4]' : isKaleido || isVance ? 'bg-[#FFFFFF]' : 'bg-[#F3F0EA]'
                  }`}
                />
                <button
                  type="submit"
                  className={`px-7 py-3 text-[11px] uppercase tracking-[0.07em] font-semibold transition-colors cursor-pointer ${
                    isAc
                      ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000]'
                      : isVance
                      ? 'rounded-none bg-[#D7191F] text-[#FFFFFF] hover:bg-[#9E0F14]'
                      : isKaleido
                      ? 'rounded-full bg-[#1C1B19] text-[#FFFFFF] hover:bg-[#B69156]'
                      : 'rounded-full bg-[#D7191F] text-[#FFF8F2] hover:bg-[#9E0F14]'
                  }`}
                >
                  {isChilli ? 'Send Inquiry' : isKaleido ? 'Request Appointment' : 'Apply for Access'}
                </button>
              </form>
            )}
          </div>
        )}

        {activeModal === 'account' && (
          <div className="space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#D7191F]">
                {isAc
                  ? 'ABSOLUTER ACCOUNT & SUBSCRIPTION PORTAL'
                  : isChilli
                  ? 'DR. CHILLI BAHRAIN CUSTOMER PORTAL'
                  : isKaleido
                  ? 'KALEIDO CIRCLE REWARDS & ORDERS'
                  : 'CUSTOMER ACCOUNT'}
              </p>
              <h2
                className={`mt-2 text-[28px] md:text-[34px] ${
                  isAc || isKaleido
                    ? 'font-serif-editorial italic'
                    : isVance
                    ? 'font-serif-editorial'
                    : 'font-normal tracking-[-0.02em]'
                }`}
              >
                {signedInEmail
                  ? 'Order History'
                  : isAc
                  ? 'Manage My Subscription'
                  : isChilli
                  ? 'Sign In to Dr. Chilli'
                  : isKaleido
                  ? 'Sign in to Kaleido Circle'
                  : 'Sign in'}
              </h2>
            </div>

            {!signedInEmail ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (accountEmail.trim()) setSignedInEmail(accountEmail.trim());
                }}
                className="space-y-4 max-w-md"
              >
                <input
                  type="email"
                  required
                  value={accountEmail}
                  onChange={(e) => setAccountEmail(e.target.value)}
                  placeholder="Email address"
                  className={`w-full px-3.5 py-2.5 border border-[#D7D4CF] text-[14px] focus:outline-none focus:border-[#000000] ${
                    isAc ? 'bg-[#F4F4F4]' : isKaleido || isVance ? 'bg-[#FFFFFF]' : 'bg-[#F3F0EA]'
                  }`}
                />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className={`w-full px-3.5 py-2.5 border border-[#D7D4CF] text-[14px] focus:outline-none focus:border-[#000000] ${
                    isAc ? 'bg-[#F4F4F4]' : isKaleido || isVance ? 'bg-[#FFFFFF]' : 'bg-[#F3F0EA]'
                  }`}
                />
                <button
                  type="submit"
                  className={`px-7 py-3 text-[11px] uppercase tracking-[0.07em] font-semibold transition-colors cursor-pointer ${
                    isAc
                      ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000]'
                      : isVance
                      ? 'rounded-none bg-[#D7191F] text-[#FFFFFF] hover:bg-[#9E0F14]'
                      : isKaleido
                      ? 'rounded-full bg-[#1C1B19] text-[#FFFFFF] hover:bg-[#B69156]'
                      : 'rounded-full bg-[#000000] text-[#FBF7EF] hover:bg-[#262525]'
                  }`}
                >
                  Sign In
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="text-[13px] text-[#5C5951]">
                  Signed in as <span className="text-[#000000] font-medium">{signedInEmail}</span>
                </p>
              </div>
            )}

            {orders.length > 0 && (
              <div className="pt-6 border-t border-[#D7D4CF] space-y-4">
                <p className="text-[11px] uppercase tracking-[0.06em] text-[#5C5951]">
                  Recent Orders ({orders.length})
                </p>
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className={`p-4 space-y-2 text-[13px] ${
                      isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                    }`}
                  >
                    <div className="flex justify-between font-medium">
                      <span>Order #{order.orderNumber}</span>
                      <span className="tabular-nums">
                        {formatPrice(order.totalUsd, order.currency, showDecimals)}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#5C5951]">
                      {order.date} · {order.shippingMethod}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
