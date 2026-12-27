import React, { useEffect, useRef, useState } from 'react';
import { ProductImage } from './ProductImage';
import { useDialog } from '../hooks/useDialog';
import { useMarketplace } from '../context/MarketplaceContext';
import { SAFE_HUBS } from '../data/mockData';
import { ShieldCheck, X, Check, Lock, Building2, Truck, Key } from 'lucide-react';
import { fmt } from '../i18n/translations';
import { PAYMENTS_ENABLED } from '../config/features';

export const EscrowCheckoutModal: React.FC = () => {
  const {
    isEscrowModalOpen,
    setIsEscrowModalOpen,
    selectedCollectible,
    formatPrice,
    createEscrowOrder,
    escrowOrders,
    collectibles,
    currentUser,
    isOwnListing,
    live,
    t,
  } = useMarketplace();
  const e = t.escrow;

  const [handoffMethod, setHandoffMethod] = useState<'safe-hub-meetup' | 'secure-escrow-courier'>(
    'safe-hub-meetup'
  );
  const [selectedHub, setSelectedHub] = useState(SAFE_HUBS[0]?.name || 'Churchill Avenue Meetup Point');
  const [paymentMethod, setPaymentMethod] = useState<'telebirr' | 'cbe-birr' | 'bank-wire' | 'card'>('telebirr');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const inspectionCode = escrowOrders.find((o) => o.id === confirmedOrderId)?.inspectionCode ?? null;

  // Start fresh each time the dialog opens (Escape/backdrop close used to leave the confirmation showing).
  useEffect(() => {
    if (isEscrowModalOpen) {
      setConfirmedOrderId(null);
      setIsProcessing(false);
      setFailed(false);
    }
    // Closing the dialog (button, Escape, backdrop) stops a purchase that has not started.
    return () => clearTimeout(timer.current);
  }, [isEscrowModalOpen]);

  useDialog(isEscrowModalOpen && !!selectedCollectible, () => handleClose());
  if (!isEscrowModalOpen || !selectedCollectible) return null;

  const available = (collectibles.find((c) => c.id === selectedCollectible.id) || selectedCollectible).status === 'active';
  const own = isOwnListing(selectedCollectible);

  const handleConfirmEscrow = () => {
    setIsProcessing(true);
    setFailed(false);
    timer.current = window.setTimeout(async () => {
      const created = await createEscrowOrder({
        collectibleId: selectedCollectible.id,
        collectibleTitle: selectedCollectible.title,
        collectibleImage: selectedCollectible.imageUrl,
        priceETB: selectedCollectible.priceETB,
        sellerId: selectedCollectible.seller.id,
        sellerName: selectedCollectible.seller.name,
        buyerId: currentUser?.id || 'buyer-me',
        buyerName: currentUser?.name || 'You',
        handoffMethod,
        selectedHub,
        paymentMethod: PAYMENTS_ENABLED ? paymentMethod : 'in-person',
      }).catch((err) => {
        console.warn('Purchase failed:', err);
        return null;
      });

      setIsProcessing(false);
      if (!created) {
        setFailed(true); // reserved by someone else meanwhile, or no connection
        return;
      }
      setConfirmedOrderId(created.id);
    }, live ? 0 : 1200);
  };

  function handleClose() {
    if (live && isProcessing) return; // the reservation is already being written
    setIsEscrowModalOpen(false);
    setConfirmedOrderId(null);
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#1a1009] border border-slate-200 dark:border-[#473020] rounded-2xl shadow-2xl overflow-hidden my-auto transition-colors">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-[#473020] bg-slate-50 dark:bg-[#1a1009]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1b5e20] dark:text-[#c5a059]" />
            <h3 className="font-cinzel text-lg font-bold text-slate-900 dark:text-[#f5f6f8]">
              {confirmedOrderId ? e.titleDone : e.title}
            </h3>
          </div>
          <button
            onClick={handleClose}
            aria-label={e.close}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#251810] text-slate-600 dark:text-[#a8907f] hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-[#5a3a24] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {!confirmedOrderId ? (
            <div className="space-y-6">
              {/* Item Summary */}
              <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-[#251810] border border-slate-200 dark:border-[#382214] rounded-xl">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-amber-400/40">
                  <div className="w-full h-full overflow-hidden"><ProductImage src={selectedCollectible.imageUrl} alt={selectedCollectible.title} category={selectedCollectible.category} width={64} compact /></div>
                  <div className="absolute bottom-0 inset-x-0 bg-black/90 text-[8px] font-cinzel text-amber-300 text-center font-bold">
                    Agoza
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-[#f5f6f8] truncate">
                    {selectedCollectible.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#a8907f] mt-0.5">
                    <span>{fmt(e.seller, { name: selectedCollectible.seller.name })}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1b5e20] dark:text-[#c5a059] font-mono font-bold">
                      {formatPrice(selectedCollectible.priceETB)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3-Step Guarantee Visual */}
              <div className="bg-slate-50 dark:bg-[#2d1c12] border border-slate-200 dark:border-[#473020] rounded-xl p-4">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-[#1b5e20] dark:text-[#c5a059] mb-3 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{e.howTitle}</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#251810] border border-slate-200 dark:border-[#473020]">
                    <span className="font-mono text-xs font-bold text-[#1b5e20] dark:text-[#c5a059] block mb-1">01. {e.step1T}</span>
                    <p className="text-[11px] text-slate-600 dark:text-[#a8907f]">{e.step1B}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#251810] border border-slate-200 dark:border-[#473020]">
                    <span className="font-mono text-xs font-bold text-[#1b5e20] dark:text-[#c5a059] block mb-1">02. {e.step2T}</span>
                    <p className="text-[11px] text-slate-600 dark:text-[#a8907f]">{e.step2B}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#251810] border border-slate-200 dark:border-[#473020]">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-[#48bb78] block mb-1">03. {e.step3T}</span>
                    <p className="text-[11px] text-slate-600 dark:text-[#a8907f]">{e.step3B}</p>
                  </div>
                </div>
              </div>

              {/* Handoff Method Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-[#a8907f] uppercase tracking-wider mb-2">
                  {e.methodLabel}
                </label>
                <div className={`grid ${PAYMENTS_ENABLED ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
                  <button
                    type="button"
                    onClick={() => setHandoffMethod('safe-hub-meetup')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      handoffMethod === 'safe-hub-meetup'
                        ? 'bg-slate-50/60 dark:bg-[#382214] border-[#1b5e20] dark:border-[#c5a059] text-slate-900 dark:text-white shadow-xs'
                        : 'bg-white dark:bg-[#251810] border-slate-200 dark:border-[#473020] text-slate-600 dark:text-[#a8907f]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-xs text-slate-900 dark:text-[#f1f2f6] mb-1">
                      <Building2 className="w-4 h-4 text-[#1b5e20] dark:text-[#c5a059]" />
                      <span>{e.meetup}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-[#a8907f]">{e.meetupDesc}</p>
                  </button>

                  {PAYMENTS_ENABLED && <button
                    type="button"
                    onClick={() => setHandoffMethod('secure-escrow-courier')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      handoffMethod === 'secure-escrow-courier'
                        ? 'bg-slate-50/60 dark:bg-[#382214] border-[#1b5e20] dark:border-[#c5a059] text-slate-900 dark:text-white shadow-xs'
                        : 'bg-white dark:bg-[#251810] border-slate-200 dark:border-[#473020] text-slate-600 dark:text-[#a8907f]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-xs text-slate-900 dark:text-[#f1f2f6] mb-1">
                      <Truck className="w-4 h-4 text-[#1b5e20] dark:text-[#c5a059]" />
                      <span>{e.courier}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-[#a8907f]">{e.courierDesc}</p>
                  </button>}
                </div>
              </div>

              {/* Hub Selection if Meetup */}
              {handoffMethod === 'safe-hub-meetup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-[#a8907f] uppercase tracking-wider mb-2">
                    {e.hubLabel}
                  </label>
                  <select
                    value={selectedHub}
                    onChange={(e) => setSelectedHub(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#2d1c12] border border-slate-200 dark:border-[#473020] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-[#f2f3f6] focus:outline-none focus:border-[#1b5e20] dark:focus:border-[#c5a059]"
                  >
                    {SAFE_HUBS.map((hub) => (
                      <option key={hub.id} value={hub.name} className="bg-white dark:bg-[#2d1c12] text-slate-900 dark:text-white">
                        {hub.name} ({hub.city} - {hub.area})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Payment Methods (hidden until real payments exist) */}
              {PAYMENTS_ENABLED && <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-[#a8907f] uppercase tracking-wider mb-2">
                  {e.payLabel}
                </label>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'telebirr', name: 'Telebirr', sub: e.instant },
                    { id: 'cbe-birr', name: 'CBE Birr', sub: e.instant },
                    { id: 'bank-wire', name: e.bank, sub: e.direct },
                    { id: 'card', name: e.card, sub: e.global },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id as any)}
                      className={`p-2.5 rounded-lg border text-center cursor-pointer transition-colors ${
                        paymentMethod === p.id
                          ? 'bg-[#1b5e20]/15 dark:bg-[#c5a059]/20 border-[#1b5e20] dark:border-[#c5a059] text-slate-900 dark:text-[#f5f6f8] font-bold'
                          : 'bg-slate-50 dark:bg-[#251810] border-slate-200 dark:border-[#473020] text-slate-600 dark:text-[#a8907f] hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <span className="block font-medium truncate">{p.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-[#a8907f]">{p.sub}</span>
                    </button>
                  ))}
                </div>
              </div>}

              {/* Pricing breakdown */}
              <div className="bg-slate-50 dark:bg-[#251810] border border-slate-200 dark:border-[#473020] rounded-xl p-3 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between text-slate-600 dark:text-[#a8907f]">
                  <span>{e.subtotal}</span>
                  <span>{formatPrice(selectedCollectible.priceETB)}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-[#a8907f]">
                  <span>{e.feeLabel}</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{e.feeValue}</span>
                </div>
                <div className="flex justify-between text-slate-900 dark:text-[#f5f6f8] font-bold pt-2 border-t border-slate-200 dark:border-[#473020] text-sm">
                  <span>{e.total}</span>
                  <span className="text-[#1b5e20] dark:text-[#c5a059]">{formatPrice(selectedCollectible.priceETB)}</span>
                </div>
              </div>

              {(own || failed || !available) && (
                <p role="status" className="p-3 rounded-xl bg-amber-50 dark:bg-[#2d1c12] border border-amber-300 dark:border-[#5a3a24] text-xs text-slate-800 dark:text-[#ede0d4]">
                  {own ? t.live.ownItem : available ? t.live.unavailable : t.avail.reservedNote}
                </p>
              )}

              {/* Submit CTA */}
              <button
                type="button"
                onClick={handleConfirmEscrow}
                disabled={isProcessing || !available || own}
                className="w-full py-3 px-4 bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#c5a059] dark:hover:bg-[#d6b068] active:bg-[#1b5e20] text-white dark:text-[#1e130c] font-bold text-sm rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span>{e.processing}</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 stroke-[2.5]" />
                    <span>{fmt(e.deposit, { price: formatPrice(selectedCollectible.priceETB) })}</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            /* Confirmation View */
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-400 dark:border-emerald-600 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 stroke-[2.5]" />
              </div>

              <div>
                <h4 className="font-cinzel text-xl font-bold text-slate-900 dark:text-[#f5f6f8] mb-1">
                  {e.doneTitle}
                </h4>
                <p className="text-xs text-slate-600 dark:text-[#a8907f] max-w-md mx-auto">
                  {fmt(e.doneBody, { name: selectedCollectible.seller.name })}
                </p>
              </div>

              {/* Inspection Token Card */}
              <div className="bg-slate-50 dark:bg-[#382214] border border-slate-200 dark:border-[#5a3a24] rounded-xl p-5 max-w-md mx-auto text-left">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-[#a8907f] mb-2">
                  <span className="flex items-center gap-1.5 text-[#1b5e20] dark:text-[#c5a059] font-bold">
                    <Key className="w-3.5 h-3.5" /> {e.codeLabel}
                  </span>
                  <span className="font-mono text-[10px] text-emerald-700 dark:text-amber-400 font-bold">{e.noShare}</span>
                </div>
                <div className="font-mono text-xl font-bold text-center py-2.5 bg-white dark:bg-[#1a1009] rounded-lg border border-slate-200 dark:border-[#473020] text-emerald-700 dark:text-emerald-400 tracking-wider">
                  {inspectionCode}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-[#a8907f] mt-3">
                  {e.codeNote}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#c5a059] dark:hover:bg-[#d6b068] text-white dark:text-[#1e130c] font-bold text-xs rounded-xl shadow cursor-pointer transition-colors"
                >
                  {e.view}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
