import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Lock,
  HelpCircle,
  CheckCircle2,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { CartItem } from './CartDrawer';
import { CurrencyConfig, formatPrice } from '../data/catalog';
import { DrChilliLogo } from './vance/DrChilliLogo';
import { getVanceProductImageProps } from '../data/vanceCatalog';

import { BrandTheme } from '../data/absoluteCollagenCatalog';

export interface CompletedOrder {
  orderNumber: string;
  date: string;
  email: string;
  customerName: string;
  address: string;
  shippingMethod: string;
  paymentMethod: string;
  items: CartItem[];
  subtotalUsd: number;
  discountUsd: number;
  shippingUsd: number;
  taxUsd: number;
  totalUsd: number;
  currency: CurrencyConfig;
}

interface ShopifyCheckoutViewProps {
  brandTheme?: BrandTheme;
  items: CartItem[];
  orderNote: string;
  currency: CurrencyConfig;
  onBackToStore: () => void;
  onOrderComplete: (order: CompletedOrder) => void;
}

const US_STATES = [
  'Alabama',
  'Arizona',
  'California',
  'Colorado',
  'Connecticut',
  'Florida',
  'Georgia',
  'Hawaii',
  'Illinois',
  'Massachusetts',
  'New Jersey',
  'New York',
  'North Carolina',
  'Oregon',
  'Texas',
  'Washington',
];

export const ShopifyCheckoutView: React.FC<ShopifyCheckoutViewProps> = ({
  brandTheme = 'kora',
  items,
  orderNote,
  currency,
  onBackToStore,
  onOrderComplete,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const isVance = brandTheme === 'vance' || brandTheme === 'kora';
  // Contact & Delivery State
  const [email, setEmail] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(true);
  const [country, setCountry] = useState(
    isVance ? 'Bahrain' : isAc ? 'United Kingdom' : isKaleido ? 'Singapore' : 'United States'
  );
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');

  // Shipping selection
  const [shippingOption, setShippingOption] = useState<'standard' | 'priority'>('standard');
  const addressEntered = Boolean(address.trim() && city.trim() && postalCode.trim());

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'windcave'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardBillingSame, setCardBillingSame] = useState(true);

  const [billingMode, setBillingMode] = useState<'same' | 'different'>('same');
  const [billCountry, setBillCountry] = useState('United States');
  const [billFirstName, setBillFirstName] = useState('');
  const [billLastName, setBillLastName] = useState('');
  const [billCompany, setBillCompany] = useState('');
  const [billAddress, setBillAddress] = useState('');
  const [billApartment, setBillApartment] = useState('');
  const [billCity, setBillCity] = useState('');
  const [billState, setBillState] = useState('');
  const [billPostal, setBillPostal] = useState('');
  const [billPhone, setBillPhone] = useState('');

  const [saveShopDismissed, setSaveShopDismissed] = useState(false);

  const [discountInput, setDiscountInput] = useState('');
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string | null>(null);
  const [discountError, setDiscountError] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<CompletedOrder | null>(null);

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );
  const discountUsd =
    appliedDiscountCode === 'CHILLI10' || appliedDiscountCode === 'KORA10'
      ? Math.round(subtotalUsd * 0.1)
      : appliedDiscountCode === 'WELCOME'
      ? Math.min(subtotalUsd, 10)
      : 0;
  const shippingUsd = addressEntered && shippingOption === 'priority' ? 5.3 : 0;
  const taxableUsd = Math.max(0, subtotalUsd - discountUsd);
  const taxUsd = addressEntered ? Math.round(taxableUsd * 0.1) : 0;
  const totalUsd = taxableUsd + shippingUsd + taxUsd;

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    const code = discountInput.trim().toUpperCase();
    if (code === 'CHILLI10' || code === 'KORA10' || code === 'WELCOME') {
      setAppliedDiscountCode(code);
      setDiscountError('');
    } else {
      setDiscountError('Try CHILLI10 (10% off) or WELCOME');
    }
  };

  const finalizeOrder = (methodLabel: string, overrideCustomer?: { email?: string; first?: string; last?: string; addr?: string }) => {
    const orderNum = `${isAc ? 'AC' : isVance ? 'DC' : isKaleido ? 'KLD' : 'KR'}-${Math.floor(1040 + Math.random() * 8900)}`;
    const fName = overrideCustomer?.first || firstName || 'Guest';
    const lName = overrideCustomer?.last || lastName || 'Customer';
    const fullName = `${fName} ${lName}`.trim();
    const fullAddress =
      overrideCustomer?.addr ||
      (isVance
        ? `${address || 'Building 214, Road 3803, Block 338'}${apartment ? `, ${apartment}` : ''}, ${
            city || 'Adliya, Manama'
          } ${postalCode || ''}, ${country}`
        : isKaleido
        ? `${address || '2 Orchard Turn, ION Orchard'}${apartment ? `, ${apartment}` : ''}, ${
            city || 'Singapore'
          } ${postalCode || '238801'}, ${country}`
        : `${address || '42 Coastal Terrace'}${apartment ? `, ${apartment}` : ''}, ${
            city || 'Santa Monica'
          } ${stateCode || 'CA'} ${postalCode || '90401'}, ${country}`);

    const order: CompletedOrder = {
      orderNumber: orderNum,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      email:
        overrideCustomer?.email ||
        email ||
        (isAc
          ? 'member@absolutecollagen.com'
          : isVance
          ? 'hello@drchilli.bh'
          : isKaleido
          ? 'concierge@kaleidojewellery.com'
          : 'customer@koraliving.com'),
      customerName: fullName,
      address: fullAddress,
      shippingMethod: isAc
        ? 'Letterbox Tracked Dispatch (2–3 working days)'
        : isVance
        ? shippingOption === 'priority'
          ? 'Same-Day Bahrain Express Courier'
          : 'Fast Local Bahrain Delivery (1–2 days)'
        : isKaleido
        ? shippingOption === 'priority'
          ? 'Same-Day Islandwide Courier / Boutique Pickup'
          : 'Tracked Local Courier Delivery (1–2 working days)'
        : shippingOption === 'priority'
        ? 'Priority Air Freight (7–10 business days)'
        : 'Complimentary White-Glove Delivery (2–3 weeks)',
      paymentMethod: methodLabel,
      items: [...items],
      subtotalUsd,
      discountUsd,
      shippingUsd,
      taxUsd,
      totalUsd,
      currency,
    };

    setConfirmedOrder(order);
    onOrderComplete(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Enter an email';
    }
    if (!firstName.trim()) {
      nextErrors.firstName = 'Enter a first name';
    }
    if (!lastName.trim()) {
      nextErrors.lastName = 'Enter a last name';
    }
    if (!address.trim()) {
      nextErrors.address = 'Enter an address';
    }
    if (!city.trim()) {
      nextErrors.city = 'Enter a city';
    }
    if (!stateCode.trim()) {
      nextErrors.stateCode = 'Select a state / province';
    }
    if (!postalCode.trim()) {
      nextErrors.postalCode = 'Enter a ZIP / postal code';
    }
    if (!phone.trim()) {
      nextErrors.phone = 'Enter a phone number';
    }

    if (paymentMethod === 'card') {
      if (!cardNumber.trim()) nextErrors.cardNumber = 'Enter a card number';
      if (!cardExpiry.trim()) nextErrors.cardExpiry = 'Enter an expiration date';
      if (!cardCvc.trim()) nextErrors.cardCvc = 'Enter a security code';
      if (!cardName.trim()) nextErrors.cardName = 'Enter the name on card';
    }

    const needSeparateBilling =
      (paymentMethod === 'windcave' && billingMode === 'different') ||
      (paymentMethod === 'card' && !cardBillingSame);

    if (needSeparateBilling) {
      if (!billFirstName.trim()) nextErrors.billFirstName = 'Enter a first name';
      if (!billLastName.trim()) nextErrors.billLastName = 'Enter a last name';
      if (!billAddress.trim()) nextErrors.billAddress = 'Enter an address';
      if (!billCity.trim()) nextErrors.billCity = 'Enter a city';
      if (!billState.trim()) nextErrors.billState = 'Select a state / province';
      if (!billPostal.trim()) nextErrors.billPostal = 'Enter a ZIP / postal code';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const methodLabel =
      paymentMethod === 'card'
        ? `Credit card ending in ${cardNumber.slice(-4) || '4242'}`
        : 'Windcave Payments';
    finalizeOrder(methodLabel);
  };

  const inputBase =
    'w-full px-3.5 py-3 rounded-[5px] bg-white border text-[14px] text-[#000000] placeholder:text-[#707070] focus:outline-none transition-colors';
  const inputBorder = (errKey: string) =>
    errors[errKey]
      ? 'border-[#DD1D1D] focus:border-[#DD1D1D]'
      : 'border-[#D9D9D9] focus:border-[#1773B0]';

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#000000]">
      {/* Header */}
      <header
        className={`border-b ${
          isAc
            ? 'bg-[#F7E500] border-[#000000]/15'
            : isVance
            ? 'bg-[#141010] border-b-2 border-[#D7191F] text-white'
            : isKaleido
            ? 'bg-[#FAF8F5] border-[#E6E2D8]'
            : 'bg-[#FFFFFF] border-[#E6E6E6]'
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-10 h-[68px] flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToStore}
            className={`cursor-pointer ${
              isAc
                ? 'font-serif-editorial text-[24px] tracking-[-0.02em]'
                : isVance
                ? 'font-serif-editorial text-[22px] tracking-[0.18em] uppercase text-white'
                : isKaleido
                ? 'font-serif-editorial text-[22px] tracking-[0.22em] uppercase text-[#1C1B19]'
                : 'text-[24px] font-medium tracking-[-0.04em]'
            }`}
          >
            {isAc ? (
              <>
                Absolute <span className="italic font-semibold">Collagen</span>
              </>
            ) : isVance ? (
              <DrChilliLogo invert />
            ) : isKaleido ? (
              'KALEIDO'
            ) : (
              'kora'
            )}
          </button>

          <button
            type="button"
            onClick={onBackToStore}
            aria-label="Return to cart"
            className={`p-2 cursor-pointer ${
              isVance ? 'text-white hover:opacity-80' : isAc || isKaleido ? 'text-[#000000]' : 'text-[#1773B0] hover:text-[#000000]'
            }`}
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>
      </header>

      {/* Main Two-Column Shopify Split */}
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Main Form Column */}
        <div className="lg:col-span-7 px-5 md:px-10 py-8 lg:pr-12">
          {confirmedOrder ? (
            <div className="space-y-8 py-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-8 h-8 text-[#000000] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[12px] uppercase tracking-[0.06em] text-[#707070]">
                    Confirmation #{confirmedOrder.orderNumber}
                  </p>
                  <h1 className="mt-1 text-[26px] font-semibold tracking-[-0.02em]">
                    Thank you, {confirmedOrder.customerName}!
                  </h1>
                </div>
              </div>

              <div className="p-5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[6px] space-y-2">
                <p className="text-[15px] font-medium">Your order is confirmed</p>
                <p className="text-[13px] leading-[1.6] text-[#555555]">
                  {isAc
                    ? 'Your daily Absolute Collagen sachets and Cyber gifts are packed for tracked letterbox delivery. Receipt sent to '
                    : isVance
                    ? 'Your small-batch Dr. Chilli hot sauces, olives, and pastes are packed fresh in Bahrain for local courier delivery. Receipt sent to '
                    : isKaleido
                    ? 'Your Kaleido Jewellery pieces are carefully wrapped in anti-tarnish keepsake pouches at our Singapore studio. Receipt sent to '
                    : 'Your made-to-order kora pieces have entered our New Zealand workshop queue and are scheduled for delivery within 2–3 weeks. Receipt sent to '}
                  <span className="text-[#000000] font-medium">{confirmedOrder.email}</span>.
                </p>
              </div>

              <div className="p-5 border border-[#E5E5E5] rounded-[6px] grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13px]">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.05em] text-[#707070]">
                    Contact information
                  </p>
                  <p>{confirmedOrder.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.05em] text-[#707070]">
                    Payment method
                  </p>
                  <p>{confirmedOrder.paymentMethod}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.05em] text-[#707070]">
                    Shipping address
                  </p>
                  <p className="text-[#555555]">{confirmedOrder.address}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.05em] text-[#707070]">
                    Shipping method
                  </p>
                  <p className="text-[#555555]">{confirmedOrder.shippingMethod}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-2 text-[12px] text-[#555555]">
                  <ShieldCheck className="w-4 h-4 text-[#D7191F]" />
                  Small-batch freshness guaranteed · +973 37727227
                </span>
                <button
                  type="button"
                  onClick={onBackToStore}
                  className="px-7 py-3 rounded-[6px] bg-[#000000] text-white text-[14px] font-medium hover:bg-[#262525] cursor-pointer"
                >
                  Continue shopping
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePayNow} noValidate className="space-y-6">
              {/* Express Checkout */}
              <div className="space-y-3">
                <p className="text-[12px] text-center text-[#707070]">
                  Express checkout
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      finalizeOrder('Shop Pay Express', {
                        email: 'hello@drchilli.bh',
                        first: 'Shop',
                        last: 'Member',
                      })
                    }
                    className="h-[46px] rounded-[5px] bg-[#5A31F4] hover:bg-[#4922D9] text-white font-semibold text-[18px] tracking-[-0.03em] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    shop
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      finalizeOrder('Google Pay', {
                        email: 'orders@drchilli.bh',
                        first: 'Google',
                        last: 'Customer',
                      })
                    }
                    className="h-[46px] rounded-[5px] bg-[#000000] hover:bg-[#222222] text-white font-medium text-[15px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-[11px] font-bold text-[#4285F4]">
                      G
                    </span>
                    <span>Pay</span>
                  </button>
                </div>

                <div className="relative flex items-center pt-3 pb-1">
                  <div className="flex-grow border-t border-[#E6E6E6]" />
                  <span className="px-3 text-[11px] uppercase text-[#707070]">OR</span>
                  <div className="flex-grow border-t border-[#E6E6E6]" />
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2.5">
                <h2 className="text-[20px] font-semibold tracking-[-0.01em]">
                  Contact
                </h2>
                <div>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError('email');
                      }}
                      placeholder="Email"
                      className={`${inputBase} ${inputBorder('email')} pr-10`}
                    />
                    <HelpCircle className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.email}</p>
                  )}
                </div>

                <label className="flex items-center gap-2.5 text-[13px] text-[#333333] pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={marketingOptIn}
                    onChange={(e) => setMarketingOptIn(e.target.checked)}
                    className="w-4 h-4 accent-[#262525] rounded-xs"
                  />
                  <span>Email me with news and offers</span>
                </label>
              </div>

              {/* Delivery */}
              <div className="space-y-3 pt-1">
                <h2 className="text-[20px] font-semibold tracking-[-0.01em]">
                  Delivery
                </h2>

                <div className="relative rounded-[5px] border border-[#D9D9D9] bg-white px-3.5 pt-4 pb-2">
                  <label className="block text-[11px] text-[#707070] leading-none">
                    Country/Region
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-[#000000] focus:outline-none pt-0.5 cursor-pointer"
                  >
                    <option>Bahrain</option>
                    <option>Singapore</option>
                    <option>Malaysia</option>
                    <option>United States</option>
                    <option>New Zealand</option>
                    <option>Australia</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        clearError('firstName');
                      }}
                      placeholder="First name"
                      className={`${inputBase} ${inputBorder('firstName')}`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        clearError('lastName');
                      }}
                      placeholder="Last name"
                      className={`${inputBase} ${inputBorder('lastName')}`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company (optional)"
                  className={`${inputBase} border-[#D9D9D9] focus:border-[#1773B0]`}
                />

                <div>
                  <div className="relative">
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        clearError('address');
                      }}
                      placeholder="Address"
                      className={`${inputBase} ${inputBorder('address')} pr-10`}
                    />
                    <Search className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.address && (
                    <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.address}</p>
                  )}
                </div>

                <input
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="Apartment, suite, etc. (optional)"
                  className={`${inputBase} border-[#D9D9D9] focus:border-[#1773B0]`}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        clearError('city');
                      }}
                      placeholder="City"
                      className={`${inputBase} ${inputBorder('city')}`}
                    />
                    {errors.city && (
                      <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <select
                      value={stateCode}
                      onChange={(e) => {
                        setStateCode(e.target.value);
                        clearError('stateCode');
                      }}
                      className={`${inputBase} ${inputBorder('stateCode')} ${
                        stateCode ? 'text-[#000000]' : 'text-[#707070]'
                      }`}
                    >
                      <option value="">State</option>
                      {US_STATES.map((st) => (
                        <option key={st} value={st} className="text-[#000000]">
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.stateCode && (
                      <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.stateCode}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => {
                        setPostalCode(e.target.value);
                        clearError('postalCode');
                      }}
                      placeholder="ZIP code"
                      className={`${inputBase} ${inputBorder('postalCode')}`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.postalCode}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearError('phone');
                      }}
                      placeholder="Phone"
                      className={`${inputBase} ${inputBorder('phone')} pr-10`}
                    />
                    <HelpCircle className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Shipping method matching screenshot */}
              <div className="space-y-2.5 pt-2">
                <h2 className="text-[16px] font-semibold">Shipping method</h2>

                {!addressEntered ? (
                  <div className="p-4 rounded-[5px] bg-[#F5F5F5] text-[13px] text-[#707070]">
                    Enter your address to view rates. All duties and taxes (excl. FL) included.
                  </div>
                ) : (
                  <div className="border border-[#D9D9D9] rounded-[5px] divide-y divide-[#D9D9D9] overflow-hidden">
                    <label
                      className={`p-3.5 flex items-center justify-between gap-4 cursor-pointer ${
                        shippingOption === 'standard' ? 'bg-[#F5F5F5]' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingOption"
                          checked={shippingOption === 'standard'}
                          onChange={() => setShippingOption('standard')}
                          className="mt-1 accent-[#000000]"
                        />
                        <div>
                          <p className="text-[13px] font-medium">
                            {isAc
                              ? 'Tracked Letterbox Delivery'
                              : isVance
                              ? 'Fast Local Bahrain Courier'
                              : isKaleido
                              ? 'Tracked Singapore Local Courier'
                              : 'Complimentary White-Glove Delivery'}
                          </p>
                          <p className="text-[12px] text-[#707070]">
                            {isAc || isKaleido || isVance ? 'Delivered within 1–3 business days' : 'Delivered within 2–3 weeks'}
                          </p>
                        </div>
                      </div>
                      <span className="text-[13px] font-medium">Free</span>
                    </label>

                    <label
                      className={`p-3.5 flex items-center justify-between gap-4 cursor-pointer ${
                        shippingOption === 'priority' ? 'bg-[#F5F5F5]' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingOption"
                          checked={shippingOption === 'priority'}
                          onChange={() => setShippingOption('priority')}
                          className="mt-1 accent-[#000000]"
                        />
                        <div>
                          <p className="text-[13px] font-medium">Priority Air Freight</p>
                          <p className="text-[12px] text-[#707070]">7–10 business days</p>
                        </div>
                      </div>
                      <span className="text-[13px] font-medium tabular-nums">
                        {formatPrice(245, currency, true)}
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {/* Payment Section matching screenshots */}
              <div className="space-y-2.5 pt-2">
                <div>
                  <h2 className="text-[20px] font-semibold tracking-[-0.01em]">
                    Payment
                  </h2>
                  <p className="text-[13px] text-[#707070]">
                    All transactions are secure and encrypted.
                  </p>
                </div>

                <div className="border border-[#D9D9D9] rounded-[5px] divide-y divide-[#D9D9D9] overflow-hidden">
                  {/* Radio 1: Credit Card */}
                  <div>
                    <label
                      className={`p-3.5 flex items-center justify-between cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'bg-[#F5F5F5] border-b border-[#D9D9D9]'
                          : 'bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                          className="accent-[#000000] w-4 h-4"
                        />
                        <span className="text-[14px]">Credit card</span>
                      </div>

                      <div className="flex items-center gap-1 text-[10px] font-bold">
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#1A1F71] text-white">
                          VISA
                        </span>
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#EB001B] text-white">
                          MC
                        </span>
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#006FCF] text-white">
                          AMEX
                        </span>
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#F2F2F2] text-[#555555] border border-[#D9D9D9] font-normal">
                          +2
                        </span>
                      </div>
                    </label>

                    {paymentMethod === 'card' && (
                      <div className="p-4 bg-[#F5F5F5] space-y-3">
                        <div>
                          <div className="relative">
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => {
                                setCardNumber(e.target.value);
                                clearError('cardNumber');
                              }}
                              placeholder="Card number"
                              className={`${inputBase} ${inputBorder('cardNumber')} pr-10 tabular-nums`}
                            />
                            <Lock className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                          {errors.cardNumber && (
                            <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.cardNumber}</p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => {
                                setCardExpiry(e.target.value);
                                clearError('cardExpiry');
                              }}
                              placeholder="Expiration date (MM / YY)"
                              className={`${inputBase} ${inputBorder('cardExpiry')} tabular-nums`}
                            />
                            {errors.cardExpiry && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.cardExpiry}</p>
                            )}
                          </div>
                          <div>
                            <div className="relative">
                              <input
                                type="text"
                                value={cardCvc}
                                onChange={(e) => {
                                  setCardCvc(e.target.value);
                                  clearError('cardCvc');
                                }}
                                placeholder="Security code"
                                className={`${inputBase} ${inputBorder('cardCvc')} pr-10 tabular-nums`}
                              />
                              <HelpCircle className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                            {errors.cardCvc && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.cardCvc}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => {
                              setCardName(e.target.value);
                              clearError('cardName');
                            }}
                            placeholder="Name on card"
                            className={`${inputBase} ${inputBorder('cardName')}`}
                          />
                          {errors.cardName && (
                            <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.cardName}</p>
                          )}
                        </div>

                        <label className="flex items-center gap-2.5 text-[13px] text-[#333333] pt-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cardBillingSame}
                            onChange={(e) => setCardBillingSame(e.target.checked)}
                            className="w-4 h-4 accent-[#262525] rounded-xs"
                          />
                          <span>Use shipping address as billing address</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Radio 2: Windcave Payments */}
                  <div>
                    <label
                      className={`p-3.5 flex items-center justify-between cursor-pointer ${
                        paymentMethod === 'windcave' ? 'bg-[#F5F5F5]' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'windcave'}
                          onChange={() => setPaymentMethod('windcave')}
                          className="accent-[#000000] w-4 h-4"
                        />
                        <span className="text-[14px]">Windcave Payments</span>
                      </div>

                      <div className="flex items-center gap-1 text-[10px] font-bold">
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#1A1F71] text-white">
                          VISA
                        </span>
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#EB001B] text-white">
                          MC
                        </span>
                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#006FCF] text-white">
                          AMEX
                        </span>
                      </div>
                    </label>

                    {paymentMethod === 'windcave' && (
                      <div className="px-4 py-4 bg-[#F5F5F5] border-t border-[#D9D9D9] text-[13px] text-[#333333] text-center">
                        You&apos;ll be redirected to Windcave Payments to complete your purchase
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Billing Address Accordion Card (shown on Windcave Payments or when Card billing differs) */}
              {(paymentMethod === 'windcave' || !cardBillingSame) && (
                <div className="space-y-2.5 pt-1">
                  <h3 className="text-[16px] font-semibold">Billing address</h3>
                  <div className="border border-[#D9D9D9] rounded-[5px] divide-y divide-[#D9D9D9] overflow-hidden">
                    {paymentMethod === 'windcave' && (
                      <>
                        <label
                          className={`p-3.5 flex items-center gap-3 text-[13px] cursor-pointer ${
                            billingMode === 'same' ? 'bg-[#F5F5F5]' : 'bg-white'
                          }`}
                        >
                          <input
                            type="radio"
                            name="billingMode"
                            checked={billingMode === 'same'}
                            onChange={() => setBillingMode('same')}
                            className="accent-[#000000] w-4 h-4"
                          />
                          <span>Same as shipping address</span>
                        </label>
                        <label
                          className={`p-3.5 flex items-center gap-3 text-[13px] cursor-pointer ${
                            billingMode === 'different' ? 'bg-[#F5F5F5]' : 'bg-white'
                          }`}
                        >
                          <input
                            type="radio"
                            name="billingMode"
                            checked={billingMode === 'different'}
                            onChange={() => setBillingMode('different')}
                            className="accent-[#000000] w-4 h-4"
                          />
                          <span>Use a different billing address</span>
                        </label>
                      </>
                    )}

                    {((paymentMethod === 'windcave' && billingMode === 'different') ||
                      (paymentMethod === 'card' && !cardBillingSame)) && (
                      <div className="p-4 bg-[#F5F5F5] space-y-3">
                        <div className="relative rounded-[5px] border border-[#D9D9D9] bg-white px-3.5 pt-4 pb-2">
                          <label className="block text-[11px] text-[#707070] leading-none">
                            Country/Region
                          </label>
                          <select
                            value={billCountry}
                            onChange={(e) => setBillCountry(e.target.value)}
                            className="w-full bg-transparent text-[14px] text-[#000000] focus:outline-none pt-0.5 cursor-pointer"
                          >
                            <option>Bahrain</option>
                            <option>United States</option>
                            <option>New Zealand</option>
                            <option>Australia</option>
                            <option>United Kingdom</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              value={billFirstName}
                              onChange={(e) => {
                                setBillFirstName(e.target.value);
                                clearError('billFirstName');
                              }}
                              placeholder="First name"
                              className={`${inputBase} ${inputBorder('billFirstName')}`}
                            />
                            {errors.billFirstName && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">
                                {errors.billFirstName}
                              </p>
                            )}
                          </div>
                          <div>
                            <input
                              type="text"
                              value={billLastName}
                              onChange={(e) => {
                                setBillLastName(e.target.value);
                                clearError('billLastName');
                              }}
                              placeholder="Last name"
                              className={`${inputBase} ${inputBorder('billLastName')}`}
                            />
                            {errors.billLastName && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">
                                {errors.billLastName}
                              </p>
                            )}
                          </div>
                        </div>

                        <input
                          type="text"
                          value={billCompany}
                          onChange={(e) => setBillCompany(e.target.value)}
                          placeholder="Company (optional)"
                          className={`${inputBase} border-[#D9D9D9]`}
                        />

                        <div>
                          <div className="relative">
                            <input
                              type="text"
                              value={billAddress}
                              onChange={(e) => {
                                setBillAddress(e.target.value);
                                clearError('billAddress');
                              }}
                              placeholder="Address"
                              className={`${inputBase} ${inputBorder('billAddress')} pr-10`}
                            />
                            <Search className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                          {errors.billAddress && (
                            <p className="mt-1 text-[12px] text-[#DD1D1D]">
                              {errors.billAddress}
                            </p>
                          )}
                        </div>

                        <input
                          type="text"
                          value={billApartment}
                          onChange={(e) => setBillApartment(e.target.value)}
                          placeholder="Apartment, suite, etc. (optional)"
                          className={`${inputBase} border-[#D9D9D9]`}
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <input
                              type="text"
                              value={billCity}
                              onChange={(e) => {
                                setBillCity(e.target.value);
                                clearError('billCity');
                              }}
                              placeholder="City"
                              className={`${inputBase} ${inputBorder('billCity')}`}
                            />
                            {errors.billCity && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.billCity}</p>
                            )}
                          </div>
                          <div>
                            <select
                              value={billState}
                              onChange={(e) => {
                                setBillState(e.target.value);
                                clearError('billState');
                              }}
                              className={`${inputBase} ${inputBorder('billState')} ${
                                billState ? 'text-[#000000]' : 'text-[#707070]'
                              }`}
                            >
                              <option value="">State</option>
                              {US_STATES.map((st) => (
                                <option key={st} value={st} className="text-[#000000]">
                                  {st}
                                </option>
                              ))}
                            </select>
                            {errors.billState && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">{errors.billState}</p>
                            )}
                          </div>
                          <div>
                            <input
                              type="text"
                              value={billPostal}
                              onChange={(e) => {
                                setBillPostal(e.target.value);
                                clearError('billPostal');
                              }}
                              placeholder="ZIP code"
                              className={`${inputBase} ${inputBorder('billPostal')}`}
                            />
                            {errors.billPostal && (
                              <p className="mt-1 text-[12px] text-[#DD1D1D]">
                                {errors.billPostal}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="relative">
                          <input
                            type="tel"
                            value={billPhone}
                            onChange={(e) => setBillPhone(e.target.value)}
                            placeholder="Phone (optional)"
                            className={`${inputBase} border-[#D9D9D9] pr-10`}
                          />
                          <HelpCircle className="w-4 h-4 text-[#707070] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Save my information bar */}
              {!saveShopDismissed && (
                <div className="flex items-center justify-between gap-4 pt-2">
                  <div className="space-y-0.5">
                    <p className="text-[13px] font-medium text-[#222222]">
                      Save my information for a faster checkout
                    </p>
                    <p className="text-[11px] text-[#707070]">
                      By paying, you agree to create a Shop account subject to Shop&apos;s{' '}
                      <span className="underline">Terms</span> and{' '}
                      <span className="underline">Privacy Policy</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSaveShopDismissed(true)}
                    className="px-3.5 py-2 border border-[#D9D9D9] rounded-[5px] text-[12px] text-[#333333] hover:bg-[#F5F5F5] shrink-0 cursor-pointer"
                  >
                    Not now
                  </button>
                </div>
              )}

              {/* Pay now button */}
              <button
                type="submit"
                className={`w-full py-4 rounded-[6px] text-white text-[15px] font-medium transition-colors cursor-pointer ${
                  isVance ? 'bg-[#D7191F] hover:bg-[#9E0F14]' : 'bg-[#3E3E3E] hover:bg-[#000000]'
                }`}
              >
                Pay now
              </button>

              <div className="pt-4 border-t border-[#E6E6E6]">
                <button
                  type="button"
                  onClick={onBackToStore}
                  className="text-[12px] underline text-[#555555] hover:text-[#000000] cursor-pointer"
                >
                  Terms and policies
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Sticky Order Summary Column (#FAFAFA matching checkout screenshots) */}
        <aside className="lg:col-span-5 bg-[#FAFAFA] border-l border-[#E6E6E6] px-5 md:px-10 py-10 space-y-6">
          <div className="space-y-4">
            {(confirmedOrder ? confirmedOrder.items : items).map((item) => {
              const swatchObj = item.product.swatches.find(
                (s) => s.name === item.swatchName
              );
              return (
                <div key={item.key} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 bg-white border border-[#E5E5E5] rounded-[6px] shrink-0 p-1">
                    <div className="w-full h-full overflow-hidden flex items-center justify-center rounded-[4px]">
                      {(() => {
                        const imgProps = isVance
                          ? getVanceProductImageProps(item.product.id, item.product.image)
                          : { className: 'object-contain', style: undefined };
                        return (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            style={imgProps.style}
                            className={`w-full h-full ${imgProps.className}`}
                          />
                        );
                      })()}
                    </div>
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#666666] text-white text-[11px] font-medium flex items-center justify-center tabular-nums">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-normal text-[#000000] truncate">
                      {item.product.name}
                      {isVance ? '' : ` [${swatchObj?.mill || 'Ostuni'}]`}
                    </p>
                    <p className="text-[12px] text-[#707070] truncate">
                      {item.swatchName} / {item.product.timberOption || item.variantName}
                    </p>
                  </div>
                  <span className="text-[14px] tabular-nums shrink-0 text-[#000000]">
                    {formatPrice(item.product.priceUsd * item.quantity, currency, true)}
                  </span>
                </div>
              );
            })}
          </div>

          {orderNote && (
            <div className="p-3 bg-white border border-[#E5E5E5] rounded-[5px] text-[12px] text-[#555555]">
              <span className="font-medium text-[#000000]">Order note:</span> {orderNote}
            </div>
          )}

          {/* Discount Code Box */}
          {!confirmedOrder && (
            <form onSubmit={handleApplyDiscount} className="space-y-2 pt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={discountInput}
                  onChange={(e) => setDiscountInput(e.target.value)}
                  placeholder="Discount code (try CHILLI10)"
                  className="flex-1 px-3.5 py-2.5 bg-white border border-[#D9D9D9] rounded-[5px] text-[13px] focus:outline-none focus:border-[#1773B0]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#EDEDED] hover:bg-[#E0E0E0] text-[#333333] border border-[#D9D9D9] rounded-[5px] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {appliedDiscountCode && (
                <p className="inline-flex items-center gap-1.5 text-[12px] text-[#333333]">
                  <Tag className="w-3.5 h-3.5" />
                  Discount {appliedDiscountCode} applied
                </p>
              )}
              {discountError && <p className="text-[12px] text-[#707070]">{discountError}</p>}
            </form>
          )}

          {/* Totals matching screenshot */}
          <div className="space-y-2.5 text-[14px]">
            <div className="flex justify-between">
              <span className="text-[#333333]">Subtotal</span>
              <span className="tabular-nums text-[#000000]">
                {formatPrice(confirmedOrder ? confirmedOrder.subtotalUsd : subtotalUsd, currency, true)}
              </span>
            </div>

            {(confirmedOrder ? confirmedOrder.discountUsd : discountUsd) > 0 && (
              <div className="flex justify-between text-[#1773B0]">
                <span>Discount ({appliedDiscountCode})</span>
                <span className="tabular-nums">
                  −{formatPrice(confirmedOrder ? confirmedOrder.discountUsd : discountUsd, currency, true)}
                </span>
              </div>
            )}

            <div className="flex justify-between items-center">
              <span className="text-[#333333] inline-flex items-center gap-1">
                Shipping
                <HelpCircle className="w-3.5 h-3.5 text-[#707070]" />
              </span>
              {!addressEntered && !confirmedOrder ? (
                <span className="text-[12px] text-[#707070]">Enter shipping address</span>
              ) : (
                <span className="tabular-nums text-[#000000]">
                  {(confirmedOrder ? confirmedOrder.shippingUsd : shippingUsd) === 0
                    ? 'Free'
                    : formatPrice(
                        confirmedOrder ? confirmedOrder.shippingUsd : shippingUsd,
                        currency,
                        true
                      )}
                </span>
              )}
            </div>

            <div className="flex justify-between items-center">
              <span className="text-[#333333]">Taxes</span>
              {!addressEntered && !confirmedOrder ? (
                <span className="inline-block w-8 h-3 rounded-full bg-[#E6E6E6]" />
              ) : (
                <span className="tabular-nums text-[#000000]">
                  {formatPrice(confirmedOrder ? confirmedOrder.taxUsd : taxUsd, currency, true)}
                </span>
              )}
            </div>

            <div className="pt-4 flex items-baseline justify-between">
              <span className="text-[16px] font-semibold">Total</span>
              <div className="flex items-baseline gap-2">
                <span className="text-[12px] text-[#707070]">{currency.code}</span>
                <span className="text-[20px] font-semibold tabular-nums">
                  {formatPrice(confirmedOrder ? confirmedOrder.totalUsd : totalUsd, currency, true)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
