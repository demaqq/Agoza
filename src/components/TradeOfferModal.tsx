import React, { useState } from 'react';
import { ProductImage } from './ProductImage';
import { useDialog } from '../hooks/useDialog';
import { useMarketplace } from '../context/MarketplaceContext';
import { Tag, X, Check, ArrowRight } from 'lucide-react';
import { CounterOfferSlider } from './CounterOfferSlider';
import { fmt } from '../i18n/translations';


export const TradeOfferModal: React.FC = () => {
  const {
    isOfferModalOpen,
    setIsOfferModalOpen,
    selectedCollectible,
    formatPrice,
    submitOffer,
    isOwnListing,
    currentUser,
    t,
  } = useMarketplace();
  const o = t.offer;

  const [offerPrice, setOfferPrice] = useState<number>(() => {
    return selectedCollectible ? Math.round(selectedCollectible.priceETB * 0.9) : 0;
  });
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update offer price when selectedCollectible changes
  React.useEffect(() => {
    if (selectedCollectible) {
      setOfferPrice(Math.round(selectedCollectible.priceETB * 0.9));
    }
  }, [selectedCollectible?.id]);
  React.useEffect(() => {
    if (!isOfferModalOpen) return;
    setMessage('');
    setError(null);
  }, [isOfferModalOpen]);

  useDialog(isOfferModalOpen && !!selectedCollectible, () => setIsOfferModalOpen(false));
  if (!isOfferModalOpen || !selectedCollectible) return null;

  const handleShortcut = (pct: number) => {
    const discounted = Math.round(selectedCollectible.priceETB * (1 - pct / 100));
    setOfferPrice(discounted);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setError(null);
    const sent = await submitOffer({
      collectibleId: selectedCollectible.id,
      collectibleTitle: selectedCollectible.title,
      buyerName: currentUser?.name || 'You',
      buyerAvatar: currentUser?.avatar || '',
      buyerLocation: currentUser?.city || 'Addis Ababa',
      type: 'cash-offer',
      offerAmountETB: offerPrice,
      message: message || fmt(o.defaultMessage, { price: formatPrice(offerPrice), title: selectedCollectible.title }),
    });

    setIsSending(false);
    if (!sent) {
      setError(isOwnListing(selectedCollectible) ? t.live.ownItem : t.live.unavailable);
      return;
    }
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsOfferModalOpen(false);
    }, 1500);
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#1e130c] border border-amber-900/30 dark:border-[#422919] rounded-3xl shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-[#382316] bg-slate-50 dark:bg-[#251810]">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-emerald-700 dark:text-[#d4a373]" />
            <h3 className="font-cinzel text-base font-bold text-slate-900 dark:text-[#fbf5ef]">
              {o.title}
            </h3>
          </div>
          <button
            onClick={() => setIsOfferModalOpen(false)}
            aria-label={t.common.close}
            className="p-1.5 rounded-xl bg-white dark:bg-[#342318] text-slate-500 dark:text-[#d7beaa] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-[#4d3221] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 bg-white dark:bg-[#1e130c]">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Item Preview */}
              <div className="flex items-center gap-3 p-3 bg-[#251810] border border-[#382214] rounded-xl">
                <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-amber-400/40">
                  <div className="w-full h-full overflow-hidden"><ProductImage src={selectedCollectible.imageUrl} alt={selectedCollectible.title} category={selectedCollectible.category} width={56} compact /></div>
                  <div className="absolute bottom-0 inset-x-0 bg-black/85 text-[7px] font-serif text-amber-300 text-center font-bold">
                    አጎዛ
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-[#f5f6f8] truncate">
                    {selectedCollectible.title}
                  </h4>
                  <div className="text-xs text-[#a8907f] mt-0.5">
                    {o.asking}{' '}
                    <span className="font-mono text-[#f5f6f8] font-bold">
                      {formatPrice(selectedCollectible.priceETB)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Counter Offer Slider with Ethiopian Bargain Math */}
              <CounterOfferSlider
                originalPriceETB={selectedCollectible.priceETB}
                currentOfferETB={offerPrice}
                onChange={setOfferPrice}
                formatPrice={formatPrice}
              />

              {/* Message to Seller */}
              <div>
                <label htmlFor="offer-note" className="block text-xs font-semibold text-slate-500 dark:text-[#a8907f] uppercase tracking-wider mb-2">
                  {o.noteLabel}
                </label>
                <textarea
                  id="offer-note"
                  rows={2}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={o.notePlaceholder}
                  className="w-full bg-slate-100 dark:bg-[#1a110a] border border-slate-200 dark:border-[#422919] rounded-xl p-3 text-xs text-slate-900 dark:text-[#fbf5ef] focus:outline-none focus:border-[#d4a373] resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-1">
                {error && (
                  <p role="alert" className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-xs text-red-800 dark:text-red-200">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 px-4 bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#d4a373] dark:hover:bg-[#e0b487] text-white dark:text-[#1e130c] font-bold text-xs rounded-xl shadow-lg transition-colors cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span>{fmt(o.submit, { seller: selectedCollectible.seller.name })}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center text-slate-500 dark:text-[#9e8471] mt-2">
                  {o.protection}
                </p>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-950/60 border border-emerald-600 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7 stroke-[2.5]" />
              </div>
              <h4 className="font-cinzel text-lg font-bold text-[#f5f6f8]">
                {o.successTitle}
              </h4>
              <p className="text-xs text-[#a8907f] max-w-xs mx-auto">
                {fmt(o.successBody, { seller: selectedCollectible.seller.name })}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
