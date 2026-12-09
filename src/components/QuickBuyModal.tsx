import React, { useState, useEffect } from 'react';
import { ProductImage } from './ProductImage';
import { useDialog } from '../hooks/useDialog';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Zap,
  X,
  Check,
  ShieldCheck,
  MapPin,
  Lock,
  Building2,
  Smartphone,
  CreditCard,
  MessageSquare,
} from 'lucide-react';
import { SAFE_HUBS } from '../data/mockData';
import { fmt } from '../i18n/translations';
import agozaLogoImg from '../assets/images/agoza_logo.svg';

export const QuickBuyModal: React.FC = () => {
  const {
    isQuickBuyOpen,
    setIsQuickBuyOpen,
    quickBuyItem,
    formatPrice,
    createEscrowOrder,
    currentUser,
    t,
    setIsChatOpen,
    setActiveView,
  } = useMarketplace();
  const q = t.quickBuy;

  const [paymentMethod, setPaymentMethod] = useState<'telebirr' | 'cbe-birr' | 'card'>('telebirr');
  const [selectedHub, setSelectedHub] = useState<string>(SAFE_HUBS[0]?.name || 'CBE Main Tower Hub (Bole)');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderId: string;
    inspectionPin: string;
  } | null>(null);

  useEffect(() => {
    if (!isQuickBuyOpen) return;
    setOrderConfirmed(null);
    setIsProcessing(false);
  }, [isQuickBuyOpen]);

  useDialog(isQuickBuyOpen && !!quickBuyItem, () => setIsQuickBuyOpen(false));
  if (!isQuickBuyOpen || !quickBuyItem) return null;

  const handleExecuteQuickBuy = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const created = createEscrowOrder({
        collectibleId: quickBuyItem.id,
        collectibleTitle: quickBuyItem.title,
        collectibleImage: quickBuyItem.imageUrl,
        priceETB: quickBuyItem.priceETB,
        sellerId: quickBuyItem.seller.id,
        sellerName: quickBuyItem.seller.name,
        buyerId: currentUser?.id || 'usr-buyer-quick',
        buyerName: currentUser?.name || 'You (Verified Buyer)',
        handoffMethod: 'safe-hub-meetup',
        selectedHub,
        paymentMethod: paymentMethod === 'telebirr' ? 'telebirr' : paymentMethod === 'cbe-birr' ? 'cbe-birr' : 'card',
      });

      setIsProcessing(false);
      if (!created) return; // item was reserved by someone else meanwhile
      // Show the order's real inspection code (the same one the dashboard shows).
      setOrderConfirmed({ orderId: created.id, inspectionPin: created.inspectionCode });

      try {
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate?.([40, 60, 40]);
        }
      } catch {
        // ignore
      }
    }, 700);
  };

  const handleClose = () => {
    setIsQuickBuyOpen(false);
    setOrderConfirmed(null);
  };

  const handleGoToDashboard = () => {
    setIsQuickBuyOpen(false);
    setActiveView('user-dashboard');
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-white dark:bg-[#1e130c] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200/80 dark:border-[#382214] overflow-hidden flex flex-col max-h-[92vh] animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-[#382214] bg-white dark:bg-[#251810] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-500/15 dark:bg-amber-400/20 flex items-center justify-center text-emerald-700 dark:text-[#d4a373]">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-[#fbf5ef] flex items-center gap-1.5">
                <span>{q.title}</span>
                <span className="text-[10px] font-mono font-normal uppercase px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {q.badge}
                </span>
              </h3>
              <p className="text-[10px] text-slate-500 dark:text-[#a8907f]">
                {q.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-slate-500 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl cursor-pointer dark:text-[#a8907f]"
            aria-label={q.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {!orderConfirmed ? (
            <>
              {/* Product Preview Card */}
              <div className="p-3 rounded-2xl bg-white dark:bg-[#251810] border border-slate-200/80 dark:border-[#3a2315] flex items-center gap-3 shadow-2xs">
                <div className="w-16 h-16 rounded-xl  border border-slate-200/70 dark:border-[#473020] shrink-0 overflow-hidden"><ProductImage src={quickBuyItem.imageUrl} alt={quickBuyItem.title} category={quickBuyItem.category} width={64} compact /></div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-[#d4a373] block truncate">
                    {t.categoryNames[quickBuyItem.category] || quickBuyItem.category} · {t.conditions[quickBuyItem.condition] || quickBuyItem.condition}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#fbf5ef] truncate">
                    {quickBuyItem.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 dark:text-[#b89f8b]">
                    <span>{fmt(q.seller, { name: quickBuyItem.seller.name })}</span>
                    {quickBuyItem.seller.totalTrades > 0 && <span>★ {quickBuyItem.seller.rating}</span>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm sm:text-base font-extrabold font-mono text-[#1b5e20] dark:text-[#d4a373]">
                    {formatPrice(quickBuyItem.priceETB)}
                  </span>
                </div>
              </div>

              {/* Saved Payment Method Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-[#e4d2c3] mb-2 uppercase tracking-wider">
                  {q.method}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {/* Telebirr */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('telebirr')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      paymentMethod === 'telebirr'
                        ? 'bg-slate-50 dark:bg-[#342115] border-[#1b5e20] dark:border-[#d4a373] ring-1 ring-[#1b5e20] dark:ring-[#d4a373]'
                        : 'bg-white dark:bg-[#251810] border-slate-200 dark:border-[#382214] opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Smartphone className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                      {paymentMethod === 'telebirr' && (
                        <Check className="w-3.5 h-3.5 text-[#1b5e20] dark:text-[#d4a373]" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-[#fbf5ef]">Telebirr</div>
                  </button>

                  {/* CBE Birr */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cbe-birr')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      paymentMethod === 'cbe-birr'
                        ? 'bg-slate-50 dark:bg-[#342115] border-[#1b5e20] dark:border-[#d4a373] ring-1 ring-[#1b5e20] dark:ring-[#d4a373]'
                        : 'bg-white dark:bg-[#251810] border-slate-200 dark:border-[#382214] opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Building2 className="w-4 h-4 text-emerald-700 dark:text-[#d4a373]" />
                      {paymentMethod === 'cbe-birr' && (
                        <Check className="w-3.5 h-3.5 text-[#1b5e20] dark:text-[#d4a373]" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-[#fbf5ef]">CBE Birr</div>
                  </button>

                  {/* Saved Card */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-slate-50 dark:bg-[#342115] border-[#1b5e20] dark:border-[#d4a373] ring-1 ring-[#1b5e20] dark:ring-[#d4a373]'
                        : 'bg-white dark:bg-[#251810] border-slate-200 dark:border-[#382214] opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <CreditCard className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      {paymentMethod === 'card' && (
                        <Check className="w-3.5 h-3.5 text-[#1b5e20] dark:text-[#d4a373]" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-[#fbf5ef]">{q.card}</div>
                  </button>
                </div>
              </div>

              {/* Verified Safe Hub Destination */}
              <div className="p-3 rounded-2xl bg-white dark:bg-[#251810] border border-slate-200/80 dark:border-[#382214] space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-[#fbf5ef]">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700 dark:text-[#d4a373]" />
                    <span>{q.hub}</span>
                  </div>
                </div>
                <select
                  value={selectedHub}
                  onChange={(e) => setSelectedHub(e.target.value)}
                  className="w-full text-xs font-medium bg-slate-50 dark:bg-[#1a1009] border border-slate-200 dark:border-[#422919] rounded-xl px-3 py-2 text-slate-800 dark:text-[#e5d4c5] focus:outline-none"
                >
                  {SAFE_HUBS.map((hub) => (
                    <option key={hub.id} value={hub.name}>
                      {hub.name} ({hub.city})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-500 dark:text-[#a8907f]">
                  {q.hubNote}
                </p>
              </div>

              {/* Escrow Guarantee Pill */}
              <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-300">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-[11px] leading-snug">
                  <strong>{q.protection}</strong> {q.protectionBody}
                </span>
              </div>

              {/* 1-Tap Quick Buy Action Button */}
              <div className="pt-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleExecuteQuickBuy}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#d4a373] dark:hover:bg-[#e0b487] text-white dark:text-[#1e130c] font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98 disabled:opacity-60"
                >
                  {isProcessing ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white dark:border-black/40 dark:border-t-black rounded-full animate-spin" />
                      <span>{q.processing}</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 fill-current" />
                      <span>{fmt(q.buy, { price: formatPrice(quickBuyItem.priceETB) })}</span>
                    </>
                  )}
                </button>
                <div className="mt-2 text-center text-[10px] text-slate-500 dark:text-[#88776b] flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-700" />
                  <span>{q.demo}</span>
                </div>
              </div>
            </>
          ) : (
            /* Order Success State */
            <div className="py-6 text-center space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {q.okLabel}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  {q.okTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#a8907f] max-w-sm mx-auto mt-1">
                  {fmt(q.okBody, { title: quickBuyItem.title })}
                </p>
              </div>

              {/* Inspection PIN Box */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#27180e] border border-slate-200 dark:border-[#473020] max-w-sm mx-auto text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-800 dark:text-[#d4a373] uppercase tracking-wider">
                  {q.pinLabel}
                </span>
                <div className="text-xl font-mono font-extrabold text-[#1b5e20] dark:text-[#d4a373] tracking-widest">
                  {orderConfirmed.inspectionPin}
                </div>
                <p className="text-[10px] text-slate-500 dark:text-[#a8907f]">
                  {q.pinNote}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={handleGoToDashboard}
                  className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#251810] dark:hover:bg-[#342115] text-slate-800 dark:text-[#f1f2f6] text-xs font-bold cursor-pointer transition-colors"
                >
                  {q.track}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    setIsChatOpen(true);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#d4a373] dark:hover:bg-[#e0b487] text-white dark:text-[#1e130c] text-xs font-bold cursor-pointer transition-colors flex items-center justify-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{q.chat}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
