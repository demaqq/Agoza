import React, { useState, useMemo, useEffect } from 'react';
import { relativeTime } from '../utils/time';
import { useDialog } from '../hooks/useDialog';
import { Avatar } from './Avatar';
import { useMarketplace } from '../context/MarketplaceContext';
import { ImageWatermark } from './ImageWatermark';
import { VerifiedBadge } from './VerifiedBadge';
import { ProductImage } from './ProductImage';
import { fmt } from '../i18n/translations';
import { getMarketPriceIntelligence } from '../utils/marketPriceIntelligence';
import { shareUrlForListing } from '../utils/listingUrl';
import {
  X,
  ShieldCheck,
  Bookmark,
  Share2,
  Phone,
  MessageSquare,
  Lock,
  ArrowLeftRight,
  CheckCircle2,
  MapPin,
  Award,
  Star,
  ChevronDown,
  ChevronUp,
  Shield,
  Scale,
  ExternalLink,
} from 'lucide-react';

export const CollectibleDetailModal: React.FC = () => {
  const {
    selectedCollectible,
    setSelectedCollectible,
    collectibles,
    formatPrice,
    watchlist,
    toggleWatchlist,
    openChatForCollectible,
    setIsOfferModalOpen,
    setIsSwapModalOpen,
    setIsEscrowModalOpen,
    getSellerTrustScore,
    getSellerReviews,
    addReview,
    canReviewSeller,
    isOwnListing,
    isReservedByMe,
    escrowOrders,
    currentUser,
    t,
    language,
  } = useMarketplace();
  const d = t.detail;

  const [copiedLink, setCopiedLink] = useState(false);
  const [showDirectContact, setShowDirectContact] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Reviews drawer / form state
  const [showReviews, setShowReviews] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Reset per-item UI state when a different listing is opened (previously the
  // photo index and the revealed phone number leaked into the next item).
  const selectedId = selectedCollectible?.id;
  useEffect(() => {
    setActivePhotoIndex(0);
    setShowDirectContact(false);
    setShowReviews(false);
    setShowReviewForm(false);
    setCopiedLink(false);
  }, [selectedId]);

  useDialog(Boolean(selectedId), () => setSelectedCollectible(null));

  // Similar items market price comparison
  const marketIntel = useMemo(() => {
    if (!selectedCollectible) return null;
    return getMarketPriceIntelligence(selectedCollectible, collectibles);
  }, [selectedCollectible, collectibles]);

  if (!selectedCollectible) return null;

  // selectedCollectible is a snapshot; read the live status so a purchase made from
  // this screen immediately shows the item as reserved.
  const liveStatus = (collectibles.find((c) => c.id === selectedCollectible.id) || selectedCollectible).status;

  const own = isOwnListing(selectedCollectible);

  const sellerTrust = getSellerTrustScore(selectedCollectible.seller.id);
  const sellerReviews = getSellerReviews(selectedCollectible.seller.id);

  const allPhotos = [selectedCollectible.imageUrl, ...(selectedCollectible.additionalImages || [])];
  const currentPhoto = allPhotos[activePhotoIndex] || selectedCollectible.imageUrl;

  const isSaved = watchlist.includes(selectedCollectible.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    addReview({
      sellerId: selectedCollectible.seller.id,
      authorName: currentUser?.name || 'Anonymous',
      authorAvatar: currentUser?.avatar || '',
      rating: ratingInput,
      comment: commentInput.trim(),
      itemTitle: selectedCollectible.title,
      verifiedPurchase: escrowOrders.some((o) => o.collectibleId === selectedCollectible.id && o.status === 'funds-released'),
      recommend: ratingInput >= 4,
    });

    setCommentInput('');
    setShowReviewForm(false);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const handleShare = async () => {
    const url = shareUrlForListing(window.location.origin, selectedCollectible.id);
    // Native share sheet on phones (Telegram, WhatsApp…), clipboard elsewhere.
    if (navigator.share) {
      try {
        await navigator.share({ title: selectedCollectible.title, text: formatPrice(selectedCollectible.priceETB), url });
        return;
      } catch (err) {
        // Closing the share sheet isn't a failure: don't copy or say "copied".
        if ((err as { name?: string })?.name === 'AbortError') return;
        /* share unavailable (e.g. not allowed here) — fall through to copy */
      }
    }
    try {
      if (!navigator.clipboard) return;
      await navigator.clipboard.writeText(url);
    } catch {
      return; // copying was refused: don't claim the link was copied
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleClose = () => {
    setSelectedCollectible(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-xs overflow-y-auto"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={selectedCollectible.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white dark:bg-[#1a1009] border border-slate-200 dark:border-[#473020] rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col transition-colors">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-[#473020] bg-slate-50 dark:bg-[#1a1009]">
          <div className="flex flex-1 min-w-0 items-center gap-2 mr-3 text-xs text-slate-500 dark:text-[#a8907f]">
            <span className="truncate font-bold text-[#1b5e20] dark:text-[#c5a059] uppercase tracking-wider text-[11px]">
              {t.categoryNames[selectedCollectible.category] || selectedCollectible.category}
            </span>
            <span className="hidden sm:inline font-mono whitespace-nowrap">· {selectedCollectible.id.slice(0, 11)}</span>
            {selectedCollectible.authenticityGuaranteed && (
              <VerifiedBadge variant="listing" size="xs" label={t.card.verifiedListing} />
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => toggleWatchlist(selectedCollectible.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                isSaved
                  ? 'bg-[#1b5e20] text-white dark:bg-[#c5a059] dark:text-[#1e130c] border-transparent'
                  : 'bg-white dark:bg-[#251810] text-slate-600 dark:text-[#a8907f] hover:text-slate-900 dark:hover:text-white border-slate-200 dark:border-[#5a3a24]'
              }`}
              title={isSaved ? t.card.removeSaved : t.card.save}
              aria-label={isSaved ? t.card.removeSaved : t.card.save}
              aria-pressed={isSaved}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-white dark:bg-[#251810] text-slate-600 dark:text-[#a8907f] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-[#5a3a24] transition-colors cursor-pointer relative min-h-[40px] min-w-[40px] flex items-center justify-center"
              title={d.share}
              aria-label={d.share}
            >
              <Share2 className="w-4 h-4" />
              {copiedLink && (
                <span className="absolute -bottom-8 right-0 bg-[#1b5e20] dark:bg-[#c5a059] text-white dark:text-[#1e130c] text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap">
                  {d.linkCopied}
                </span>
              )}
            </button>

            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-white dark:bg-[#251810] text-slate-600 dark:text-[#a8907f] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-[#5a3a24] transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label={t.common.close}
          >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pb-20 sm:pb-6">
          {/* Left Column: Image & Details */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Clean Photo Container with Agoza Marketplace Label */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#140c07] border border-slate-200 dark:border-[#473020] shadow-sm">
              <ImageWatermark
                src={currentPhoto}
                alt={selectedCollectible.title}
                aspectRatio="aspect-[4/3]"
                size="lg"
                allowZoom={true}
                itemTitle={selectedCollectible.title}
                category={selectedCollectible.category}
                sellerName={selectedCollectible.seller.name}
              />
              <div className="absolute top-3 left-3 pointer-events-none bg-white/95 dark:bg-[#1e130c]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#5a3a24] text-xs font-semibold text-slate-800 dark:text-[#ede0d4] shadow-xs flex items-center gap-1.5 z-10">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{selectedCollectible.seller.city || selectedCollectible.seller.location}</span>
              </div>
            </div>

            {/* Photo Gallery Thumbnails (if multiple) & Watermark Security Notice */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              {allPhotos.length > 1 && (
                <div className="flex items-center gap-2">
                  {allPhotos.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`w-12 h-12 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                        activePhotoIndex === idx
                          ? 'border-[#1b5e20] dark:border-[#c5a059] scale-105 shadow-sm'
                          : 'border-slate-200 dark:border-[#5a3a24] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 dark:text-amber-400 bg-slate-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-amber-700/50">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>{d.inspectHint}</span>
              </div>
            </div>

            {/* Description & Warranty / Specs */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs uppercase font-bold text-slate-500 dark:text-[#a8907f] tracking-wider mb-2">
                  {d.descTitle}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-[#ede0d4] leading-relaxed">
                  {selectedCollectible.description}
                </p>
              </div>

              {selectedCollectible.provenance && <div className="bg-slate-50 dark:bg-[#251810] border border-slate-200 dark:border-[#473020] rounded-2xl p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-[#e2c17c] mb-1.5">
                  <Award className="w-4 h-4 text-[#1b5e20] dark:text-[#c5a059]" />
                  <span>{d.warrantyTitle}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-[#c4b19f] leading-relaxed">
                  {selectedCollectible.provenance}
                </p>
              </div>}

              {/* Trade Interests */}
              {selectedCollectible.openToTrade && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-400 mb-2">
                    <ArrowLeftRight className="w-4 h-4" />
                    <span>{d.openSwaps}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-emerald-900 dark:text-[#c3d6c9]">
                    {selectedCollectible.tradeInterests?.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-emerald-100/70 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-700/50 px-2.5 py-1 rounded-lg"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Pricing & Purchase Module */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#a8907f] mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>{selectedCollectible.origin}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{relativeTime(selectedCollectible.listedAt, language)}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#f5f6f8] leading-snug">
                  {selectedCollectible.title}
                </h2>
              </div>

              {/* Price Box */}
              <div className="bg-slate-50 dark:bg-[#2d1c12] border border-slate-200 dark:border-[#473020] rounded-2xl p-4">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs text-slate-500 dark:text-[#a8907f] uppercase tracking-wider font-bold">
                    {d.asking}
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#1b5e20] dark:text-[#c5a059] tabular-nums">
                    {formatPrice(selectedCollectible.priceETB)}
                  </span>
                </div>

                <div className="space-y-2 text-xs pt-3 border-t border-slate-200 dark:border-[#473020] text-slate-600 dark:text-[#c4b19f]">
                  <div className="flex items-center justify-between">
                    <span>{t.physicalCondition}:</span>
                    <span className="font-bold text-slate-800 dark:text-[#ede0d4]">{t.conditions[selectedCollectible.condition] || selectedCollectible.condition}</span>
                  </div>
                  {selectedCollectible.brand && (
                    <div className="flex items-center justify-between">
                      <span>{d.brand}:</span>
                      <span className="font-bold text-slate-800 dark:text-[#ede0d4]">{selectedCollectible.brand}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span>{d.model}:</span>
                    <span className="font-mono text-slate-800 dark:text-[#ede0d4] text-[11px]">{selectedCollectible.era}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{d.inspection}:</span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 text-[11px]">{d.inspectionReady}</span>
                  </div>
                </div>
              </div>

              {/* Fair Market Price Intelligence & Similar Item Deals (Anti-Cheating & Competitiveness) */}
              {marketIntel && marketIntel.similarCount > 0 && (
                <div className="bg-slate-50/80 dark:bg-[#2d1c12] border border-slate-200 dark:border-[#5a3a24] rounded-2xl p-3.5 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Scale className="w-4 h-4 text-emerald-700 dark:text-amber-400" />
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {d.marketTitle}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-amber-950 text-slate-800 dark:text-amber-300 border border-slate-200/80 dark:border-amber-700/60">
                      {fmt(d.similar, { n: marketIntel.similarCount })}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-tight">
                    {d.marketBody}
                  </p>

                  {/* Market Benchmark Range */}
                  <div className="flex items-center justify-between text-[10px] p-2 bg-white dark:bg-[#1e130c] rounded-xl border border-slate-200 dark:border-[#382214] font-mono">
                    <div>
                      <span className="text-slate-500 block dark:text-[#a8907f]">{d.lowest}</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">{formatPrice(marketIntel.lowestPrice)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block dark:text-[#a8907f]">{d.average}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">{formatPrice(marketIntel.averageMarketPrice)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block dark:text-[#a8907f]">{d.stance}</span>
                      <span className="font-bold text-emerald-700 dark:text-amber-400 uppercase">
                        {marketIntel.pricePosition === 'below-market' ? d.below : marketIntel.pricePosition === 'above-market' ? d.above : d.fair}
                      </span>
                    </div>
                  </div>

                  {/* Comparative Listings */}
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block dark:text-[#a8907f]">
                      {d.compareTitle}
                    </span>
                    {marketIntel.suggestions.slice(0, 2).map((sugg) => (
                      <div
                        key={sugg.item.id}
                        className="p-2.5 rounded-xl bg-white dark:bg-[#251810] border border-slate-200 dark:border-[#473020] text-xs space-y-1.5"
                      >
                        <div className="flex items-start gap-2.5">
                          {/* Comparative Item Image with Watermark */}
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-amber-400/50 bg-black">
                            <ProductImage src={sugg.item.imageUrl} alt="" category={sugg.item.category} width={48} compact />
                            <div className="absolute bottom-0 inset-x-0 bg-black/80 text-[7px] font-serif text-amber-300 text-center font-bold">
                              አጎዛ
                            </div>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h5 className="font-semibold text-slate-900 dark:text-white truncate text-xs">
                                {sugg.item.title}
                              </h5>
                              <span className="font-mono font-bold text-xs ml-1 whitespace-nowrap text-[#1b5e20] dark:text-[#c5a059]">
                                {formatPrice(sugg.item.priceETB)}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 text-[10px] mt-0.5">
                              <span className="text-slate-500 dark:text-[#a8907f]">{t.conditions[sugg.item.condition] || sugg.item.condition}</span>
                              <span className="text-slate-500 dark:text-[#a8907f]">·</span>
                              <span
                                className={`font-mono font-bold ${
                                  sugg.priceDifferenceETB < 0
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {sugg.priceDifferenceETB < 0
                                  ? fmt(d.cheaper, { price: formatPrice(Math.abs(sugg.priceDifferenceETB)), pct: sugg.percentageDifference })
                                  : fmt(d.higher, { price: formatPrice(sugg.priceDifferenceETB), pct: sugg.percentageDifference })}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Quality & Material Difference Analysis */}
                        <div className="text-[10.5px] p-1.5 rounded-lg bg-slate-50 dark:bg-[#382214] border border-slate-100 dark:border-[#5a3a24] text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-emerald-700 dark:text-amber-400 block mb-0.5">
                            {sugg.qualityAnalysis.hasQualityDifference ? d.qualityNote : d.conditionMatch}
                          </span>
                          <p className="text-[10px] leading-tight">
                            {sugg.qualityAnalysis.justificationReason}
                          </p>
                        </div>

                        {/* View Deal Button */}
                        <button
                          type="button"
                          onClick={() => setSelectedCollectible(sugg.item)}
                          className="w-full py-1 text-[11px] font-semibold text-[#1b5e20] dark:text-[#c5a059] bg-[#1b5e20]/10 dark:bg-[#c5a059]/15 hover:bg-[#1b5e20]/20 rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <span>{d.compareBtn}</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Transaction Action Trio (only while the item is still available) */}
              {own && liveStatus === 'active' ? (
                <p role="status" className="p-3.5 rounded-xl border border-amber-300 dark:border-[#5a3a24] bg-amber-50 dark:bg-[#2d1c12] text-xs text-slate-800 dark:text-[#ede0d4]">{t.live.ownItem}</p>
              ) : liveStatus !== 'active' ? (
                <div role="status" className="p-3.5 rounded-xl border border-amber-300 dark:border-[#5a3a24] bg-amber-50 dark:bg-[#2d1c12] text-xs text-slate-800 dark:text-[#ede0d4]">
                  <strong className="block mb-0.5">{liveStatus === 'sold' ? t.avail.sold : t.avail.reserved}</strong>
                  <span>{liveStatus === 'sold' ? t.avail.soldNote : isReservedByMe(selectedCollectible.id) ? t.live.reservedByYou : t.avail.reservedNote}</span>
                </div>
              ) : (
              <div className="space-y-2.5">
                <button
                  onClick={() => setIsEscrowModalOpen(true)}
                  className="w-full py-3 px-4 bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#c5a059] dark:hover:bg-[#d6b068] text-white dark:text-[#1e130c] font-bold text-sm rounded-xl shadow transition-colors cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Lock className="w-4 h-4 stroke-[2.5]" />
                  <span>{t.buyWithEscrow}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setIsOfferModalOpen(true)}
                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-[#473020] dark:hover:bg-[#5a3a24] text-slate-800 dark:text-[#ede0d4] font-bold text-xs rounded-xl border border-slate-200 dark:border-[#5a3a24] transition-colors cursor-pointer text-center min-h-[44px]"
                  >
                    {t.makeOffer}
                  </button>

                  {selectedCollectible.openToTrade ? (
                    <button
                      onClick={() => setIsSwapModalOpen(true)}
                      className="py-2.5 px-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-[#172b22] dark:hover:bg-[#1e382d] text-emerald-800 dark:text-emerald-300 font-bold text-xs rounded-xl border border-emerald-300 dark:border-emerald-800/60 transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 min-h-[44px]"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>{t.proposeSwap}</span>
                    </button>
                  ) : (
                    <button
                      disabled
                      className="py-2.5 px-3 bg-slate-100 dark:bg-[#251810] text-slate-500 text-xs rounded-xl border border-slate-200 dark:border-[#473020] text-center cursor-not-allowed min-h-[44px] dark:text-[#a8907f]"
                    >
                      {d.swapsClosed}
                    </button>
                  )}
                </div>
              </div>
              )}

              {/* Seller Card (Jiji Ethiopia Style with Direct Call & Chat) */}
              <div className="bg-slate-50 dark:bg-[#251810] border border-slate-200 dark:border-[#473020] rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar src={selectedCollectible.seller.avatar} name={selectedCollectible.seller.name} className="w-12 h-12" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-slate-900 dark:text-[#f2f3f7] truncate">
                        {selectedCollectible.seller.name}
                      </span>
                      {selectedCollectible.seller.verifiedKyc && <VerifiedBadge variant="seller" size="xs" label={t.card.verifiedSeller} />}
                    </div>
                  </div>

                  {!own && <button
                    onClick={() => openChatForCollectible(selectedCollectible)}
                    className="p-3 bg-[#1b5e20] dark:bg-[#473020] hover:bg-[#25732b] text-white rounded-xl transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                    title={d.messageSeller}
                    aria-label={d.messageSeller}
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>}
                </div>

                {/* Seller rating: only real review data, no invented scores */}
                <div className="mt-3 p-3 bg-white dark:bg-[#1a1009] rounded-xl border border-slate-200 dark:border-[#473020] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                      <span className="font-bold text-xs text-slate-800 dark:text-white">{d.ratingTitle}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowReviews(!showReviews)}
                      aria-expanded={showReviews}
                      className="text-[11px] font-semibold text-[#1b5e20] dark:text-[#c5a059] hover:underline cursor-pointer flex items-center gap-0.5"
                    >
                      <span>{showReviews ? d.hideReviews : d.viewReviews}</span>
                      {showReviews ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {sellerReviews.length > 0 ? (
                    <div className="flex items-center gap-1 text-xs">
                      <div className="flex items-center text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className={`w-3.5 h-3.5 ${star <= Math.round(sellerTrust.score / 20) ? 'fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                        ))}
                      </div>
                      <span className="font-bold text-slate-800 dark:text-white ml-1">{(sellerTrust.score / 20).toFixed(1)}</span>
                      <span className="text-slate-500 dark:text-slate-400">({fmt(d.reviewsCount, { n: sellerReviews.length })})</span>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{d.noRatingYet}</p>
                  )}

                  {/* Expandable Reviews List & Submit Form */}
                  {showReviews && (
                    <div className="pt-2 border-t border-slate-100 dark:border-[#473020] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          {fmt(d.buyerReviews, { n: sellerReviews.length })}
                        </span>
                        {!own && canReviewSeller(selectedCollectible.seller.id) && <button
                          type="button"
                          onClick={() => setShowReviewForm(!showReviewForm)}
                          className="text-[10px] font-bold text-[#1b5e20] dark:text-[#c5a059] hover:underline cursor-pointer"
                        >
                          {showReviewForm ? d.cancel : d.writeReview}
                        </button>}
                      </div>

                      {reviewSubmitted && (
                        <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{d.reviewDone}</span>
                        </div>
                      )}

                      {/* Write Review Form */}
                      {showReviewForm && (
                        <form onSubmit={handleReviewSubmit} className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#2d1c12] border border-slate-200 dark:border-[#5a3a24] space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">
                              {d.yourRating}
                            </span>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setRatingInput(star)}
                                  className="cursor-pointer"
                                >
                                  <Star
                                    className={`w-4 h-4 ${
                                      star <= ratingInput
                                        ? 'text-amber-400 fill-current'
                                        : 'text-slate-300 dark:text-slate-600'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          <textarea
                            rows={2}
                            placeholder={d.reviewPlaceholder}
                            maxLength={2000}
                            value={commentInput}
                            onChange={(e) => setCommentInput(e.target.value)}
                            className="w-full bg-white dark:bg-[#1e130c] border border-slate-200 dark:border-[#5a3a24] rounded-lg p-2 text-xs text-slate-900 dark:text-white resize-none focus:outline-none focus:border-[#1b5e20]"
                            required
                          />

                          <button
                            type="submit"
                            className="w-full py-1.5 bg-[#1b5e20] dark:bg-[#c5a059] text-white dark:text-[#1e130c] font-bold text-xs rounded-lg shadow cursor-pointer hover:opacity-95"
                          >
                            {d.submitRating}
                          </button>
                        </form>
                      )}

                      {/* Existing Reviews */}
                      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                        {sellerReviews.length === 0 ? (
                          <p className="text-[11px] text-slate-500 italic text-center py-2 dark:text-[#a8907f]">
                            {d.noReviews}
                          </p>
                        ) : (
                          sellerReviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="p-2 rounded-lg bg-slate-50 dark:bg-[#2d1c12] border border-slate-100 dark:border-[#473020] text-[11px] space-y-1"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-800 dark:text-slate-200">
                                  {rev.authorName}
                                </span>
                                <div className="flex items-center text-amber-400 text-[10px]">
                                  {[...Array(rev.rating)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-current" />
                                  ))}
                                  <span className="text-slate-500 ml-1 text-[9px] dark:text-[#a8907f]">{relativeTime(rev.date, language)}</span>
                                </div>
                              </div>
                              <p className="text-slate-600 dark:text-slate-300">{rev.comment}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Direct Contact Toggle */}
                <div className="mt-3">
                  {!showDirectContact ? (
                    <button
                      onClick={() => setShowDirectContact(true)}
                      className="w-full py-2.5 text-xs font-bold text-white bg-[#1b5e20] hover:bg-[#25732b] rounded-xl shadow transition-colors cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{t.showContact}</span>
                    </button>
                  ) : (
                    <div className="p-3 bg-white dark:bg-[#382214] rounded-xl border border-slate-200 dark:border-[#473020] text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-[#a8907f]">Phone:</span>
                        <a
                          href={`tel:${selectedCollectible.seller.phone}`}
                          className="font-mono text-[#1b5e20] dark:text-emerald-400 font-bold hover:underline"
                        >
                          {selectedCollectible.seller.phone}
                        </a>
                      </div>
                      {selectedCollectible.seller.telegramHandle && (
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 dark:text-[#a8907f]">Telegram:</span>
                          <span className="text-blue-500 font-mono font-medium">
                            {selectedCollectible.seller.telegramHandle}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Safe Meetup Spot info */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#251810] border border-slate-200 dark:border-[#473020] text-xs">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-[#f0f1f5] block">{t.extra.safeHub}</span>
                  <span className="text-slate-600 dark:text-[#c4b19f]">{selectedCollectible.safeMeetupSpot}</span>
                </div>
              </div>
            </div>

            {/* Buyer Protection Guarantee */}
            <div className="pt-3 border-t border-slate-100 dark:border-[#382214] text-[11px] text-slate-500 flex items-center gap-2 dark:text-[#a8907f]">
              <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-[#48bb78] shrink-0" />
              <span>
                {d.footer}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
