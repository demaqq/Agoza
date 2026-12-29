import React, { useState } from 'react';
import { ProductImage } from './ProductImage';
import { useDialog } from '../hooks/useDialog';
import { useMarketplace } from '../context/MarketplaceContext';
import { ArrowLeftRight, X, Check } from 'lucide-react';
import { fmt } from '../i18n/translations';

export const SwapProposalModal: React.FC = () => {
  const {
    isSwapModalOpen,
    setIsSwapModalOpen,
    selectedCollectible,
    formatPrice,
    currentUser,
    t,
    submitOffer,
    isOwnListing,
    userListings,
  } = useMarketplace();
  const w = t.swap;

  const [offeredTitle, setOfferedTitle] = useState('');
  const [offeredImage, setOfferedImage] = useState('');
  const [cashAdjustment, setCashAdjustment] = useState<number>(0);
  const [cashDirection, setCashDirection] = useState<'i-pay' | 'even' | 'seller-pays'>('even');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Start every proposal with a clean form.
  React.useEffect(() => {
    if (!isSwapModalOpen) return;
    setOfferedTitle('');
    setOfferedImage('');
    setCashAdjustment(0);
    setCashDirection('even');
    setMessage('');
    setError(null);
  }, [isSwapModalOpen]);

  useDialog(isSwapModalOpen && !!selectedCollectible, () => setIsSwapModalOpen(false));
  if (!isSwapModalOpen || !selectedCollectible) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalAdjustment = cashDirection === 'even' ? 0 : cashDirection === 'i-pay' ? Math.abs(cashAdjustment) : -Math.abs(cashAdjustment);

    if (isSending) return;
    setIsSending(true);
    setError(null);
    const sent = await submitOffer({
      collectibleId: selectedCollectible.id,
      collectibleTitle: selectedCollectible.title,
      buyerName: currentUser?.name || 'You',
      buyerAvatar: currentUser?.avatar || '',
      buyerLocation: currentUser?.city || 'Addis Ababa',
      type: 'swap-trade',
      offeredItemTitle: offeredTitle,
      offeredItemImage: offeredImage,
      cashAdjustmentETB: finalAdjustment,
      message: message || fmt(w.defaultMessage, {
        item: offeredTitle,
        terms: finalAdjustment === 0 ? w.msgEven : finalAdjustment > 0 ? fmt(w.msgIPay, { price: formatPrice(finalAdjustment) }) : fmt(w.msgSellerPays, { price: formatPrice(Math.abs(finalAdjustment)) }),
      }),
    });

    setIsSending(false);
    if (!sent) {
      setError(isOwnListing(selectedCollectible) ? t.live.ownItem : t.live.unavailable);
      return;
    }
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsSwapModalOpen(false);
    }, 1500);
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#1a1009] border border-[#473020] rounded-2xl shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#473020] bg-[#1a1009]">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-4 h-4 text-emerald-400" />
            <h3 className="font-cinzel text-base font-bold text-[#f5f6f8]">
              {w.title}
            </h3>
          </div>
          <button
            onClick={() => setIsSwapModalOpen(false)}
            aria-label={t.common.close}
            className="p-1.5 rounded-lg bg-[#251810] text-[#a8907f] hover:text-white border border-[#5a3a24] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Target Collectible */}
              <div className="flex items-center justify-between p-3 bg-[#251810] border border-[#382214] rounded-xl text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden"><ProductImage src={selectedCollectible.imageUrl} alt={selectedCollectible.title} category={selectedCollectible.category} width={48} compact /></div>
                  <div>
                    <span className="text-[10px] text-[#a8907f] uppercase block">{w.receive}</span>
                    <span className="font-semibold text-[#f1f2f6] line-clamp-1">{selectedCollectible.title}</span>
                    <span className="font-mono text-[#c5a059]">{formatPrice(selectedCollectible.priceETB)}</span>
                  </div>
                </div>
              </div>

              {/* What You Are Offering */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-[#a8907f] uppercase tracking-wider">
                  {w.offering}
                </label>

                <input
                  type="text"
                  placeholder={w.offeringPlaceholder}
                  value={offeredTitle}
                  onChange={(e) => setOfferedTitle(e.target.value)}
                  className="w-full bg-[#2d1c12] border border-[#473020] rounded-xl px-4 py-2.5 text-xs text-[#f2f3f6] focus:outline-none focus:border-[#c5a059]"
                  required
                />

                {/* Authentic Photo Upload for Swapped Item */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-[#a8907f]">{w.photo}</span>
                  <input
                    type="url"
                    placeholder={w.photoPlaceholder}
                    value={offeredImage}
                    onChange={(e) => setOfferedImage(e.target.value)}
                    className="w-full bg-[#2d1c12] border border-[#473020] rounded-xl px-4 py-2 text-xs text-[#f2f3f6] focus:outline-none focus:border-[#c5a059]"
                  />
                  {offeredImage && (
                    <div className="mt-2 w-20 h-16 rounded-lg overflow-hidden border border-[#473020]">
                      <img src={offeredImage} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* Cash Balancing */}
              <div>
                <label className="block text-xs font-semibold text-[#a8907f] uppercase tracking-wider mb-2">
                  {w.cash}
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setCashDirection('even')}
                    className={`py-2 px-1 text-xs rounded-lg border text-center cursor-pointer transition-colors ${
                      cashDirection === 'even'
                        ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold'
                        : 'bg-[#251810] border-[#473020] text-[#a8907f]'
                    }`}
                  >
                    {w.even}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCashDirection('i-pay')}
                    className={`py-2 px-1 text-xs rounded-lg border text-center cursor-pointer transition-colors ${
                      cashDirection === 'i-pay'
                        ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#f5f6f8] font-semibold'
                        : 'bg-[#251810] border-[#473020] text-[#a8907f]'
                    }`}
                  >
                    + {w.iPay}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCashDirection('seller-pays')}
                    className={`py-2 px-1 text-xs rounded-lg border text-center cursor-pointer transition-colors ${
                      cashDirection === 'seller-pays'
                        ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#f5f6f8] font-semibold'
                        : 'bg-[#251810] border-[#473020] text-[#a8907f]'
                    }`}
                  >
                    − {w.sellerPays}
                  </button>
                </div>

                {cashDirection !== 'even' && (
                  <div className="relative mt-2">
                    <input
                      type="number"
                      min={500}
                      step={500}
                      value={cashAdjustment}
                      onChange={(e) => setCashAdjustment(Number(e.target.value))}
                      placeholder={w.cashPlaceholder}
                      className="w-full bg-[#2d1c12] border border-[#473020] rounded-xl px-4 py-2.5 text-sm font-mono text-[#f5f6f8] focus:outline-none focus:border-[#c5a059]"
                      required
                    />
                    <div className="absolute right-4 top-2.5 text-xs text-[#a8907f] font-mono">
                      ≈ {formatPrice(cashAdjustment)}
                    </div>
                  </div>
                )}
              </div>

              {/* Note */}
              <div>
                <label className="block text-xs font-semibold text-[#a8907f] uppercase tracking-wider mb-2">
                  {w.noteLabel}
                </label>
                <textarea
                  rows={2}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={w.notePlaceholder}
                  className="w-full bg-[#2d1c12] border border-[#473020] rounded-xl p-3 text-xs text-[#f2f3f6] focus:outline-none focus:border-[#c5a059] resize-none"
                />
              </div>

              <div className="pt-2">
                {error && (
                  <p role="alert" className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-xs text-red-800 dark:text-red-200">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>{w.send}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-950/60 border border-emerald-600 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7 stroke-[2.5]" />
              </div>
              <h4 className="font-cinzel text-lg font-bold text-[#f5f6f8]">
                {w.successTitle}
              </h4>
              <p className="text-xs text-[#a8907f] max-w-xs mx-auto">
                {w.successBody}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
