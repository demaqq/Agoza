import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CollectibleCard } from './CollectibleCard';
import { VerifiedBadge } from './VerifiedBadge';
import { fmt } from '../i18n/translations';
import {
  ShieldCheck,
  Tag,
  ArrowLeftRight,
  Bookmark,
  Plus,
  Check,
} from 'lucide-react';

export const MyVaultView: React.FC = () => {
  const {
    collectibles,
    watchlist,
    tradeOffers,
    updateOfferStatus,
    escrowOrders,
    completeEscrowInspection,
    formatPrice,
    setIsListModalOpen,
    setActiveView,
    userListings,
    currentUser,
    selectedCity,
    t,
  } = useMarketplace();
  const d = t.dash;
  const statusLabel = (st: string) => ({ pending: d.pending, accepted: d.accepted, declined: d.declined, countered: d.countered } as Record<string, string>)[st] || st;

  const [activeVaultTab, setActiveVaultTab] = useState<'escrow' | 'offers' | 'saved' | 'my-listings'>('escrow');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const savedCollectibles = collectibles.filter((c) => watchlist.includes(c.id));

  const handleReleaseFunds = (orderId: string, title: string) => {
    completeEscrowInspection(orderId);
    setSuccessToast(fmt(d.released, { title }));
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleOfferAction = (offerId: string, action: 'accepted' | 'declined') => {
    updateOfferStatus(offerId, action);
    setSuccessToast(action === 'accepted' ? d.offerAccepted : d.offerDeclined);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Toast Notification */}
      {successToast && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-600 text-emerald-300 text-xs font-medium flex items-center justify-between shadow-lg">
          <span>{successToast}</span>
          <button onClick={() => setSuccessToast(null)} className="text-white hover:opacity-75">
            ✕
          </button>
        </div>
      )}

      {/* Header Profile Section */}
      <div className="bg-[#251810] border border-[#382214] rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#c5a059] to-[#8c6b2b] p-0.5 shadow-lg">
              <div className="w-full h-full bg-[#1a1009] rounded-2xl flex items-center justify-center font-cinzel text-xl font-bold text-[#c5a059]">
                {(currentUser?.name || 'AG').slice(0, 2).toUpperCase()}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-cinzel text-2xl font-bold text-[#f5f6f8]">
                  {t.myVaultTitle}
                </h1>
                {currentUser?.verified && <VerifiedBadge variant="profile" size="xs" label={d.verified} />}
              </div>
              <p className="text-xs text-[#a8907f] mt-1">
                {fmt(d.vaultSub, { city: currentUser?.city || selectedCity || 'Addis Ababa', year: (currentUser?.createdAt || new Date().toISOString()).slice(0, 4) })}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsListModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#d4a373] dark:hover:bg-[#e0b487] text-white dark:text-[#1e130c] font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer min-h-[44px]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{d.vaultPost}</span>
          </button>
        </div>

        {/* Tabbed Vault Navigation */}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-[#473020] overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveVaultTab('escrow')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              activeVaultTab === 'escrow'
                ? 'bg-[#c5a059] text-[#1e130c]'
                : 'bg-[#251810] text-[#a8907f] hover:text-white border border-[#473020]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{fmt(d.tabDeals, { n: escrowOrders.length })}</span>
            </span>
          </button>

          <button
            onClick={() => setActiveVaultTab('offers')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              activeVaultTab === 'offers'
                ? 'bg-[#c5a059] text-[#1e130c]'
                : 'bg-[#251810] text-[#a8907f] hover:text-white border border-[#473020]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>{t.bargainsAndSwaps} ({tradeOffers.length})</span>
            </span>
          </button>

          <button
            onClick={() => setActiveVaultTab('saved')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              activeVaultTab === 'saved'
                ? 'bg-[#c5a059] text-[#1e130c]'
                : 'bg-[#251810] text-[#a8907f] hover:text-white border border-[#473020]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5" />
              <span>{t.savedWatchlist} ({savedCollectibles.length})</span>
            </span>
          </button>

          <button
            onClick={() => setActiveVaultTab('my-listings')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              activeVaultTab === 'my-listings'
                ? 'bg-[#c5a059] text-[#1e130c]'
                : 'bg-[#251810] text-[#a8907f] hover:text-white border border-[#473020]'
            }`}
          >
            <span>{t.myListings} ({userListings.length})</span>
          </button>
        </div>
      </div>

      {/* Tab Content: 1. Verified Transactions */}
      {activeVaultTab === 'escrow' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#c4b19f]">
              {d.dealsTitle}
            </h2>
            <span className="text-xs text-[#a8907f]">Protected by Agoza Safe Safeguard</span>
          </div>

          {escrowOrders.length === 0 ? (
            <div className="text-center py-12 bg-[#1e130c] rounded-2xl border border-[#473020] p-6 text-[#a8907f]">
              <ShieldCheck className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-xs">{d.noDeals}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {escrowOrders.map((order) => {
                const isReleased = order.status === 'funds-released';
                return (
                  <div
                    key={order.id}
                    className="bg-[#1a1009] border border-[#473020] rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#a8907f] mb-3 pb-3 border-b border-[#473020]">
                        <span className="font-mono">Order: {order.id}</span>
                        <span
                          className={`font-semibold text-[11px] px-2 py-0.5 rounded ${
                            isReleased
                              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800'
                              : 'bg-amber-950/60 text-amber-300 border border-amber-800'
                          }`}
                        >
                          {isReleased ? `✓ ${d.completed}` : d.inTrust}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <img
                          src={order.collectibleImage}
                          alt={order.collectibleTitle}
                          className="w-14 h-14 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-[#f1f2f6] truncate">
                            {order.collectibleTitle}
                          </h4>
                          <span className="font-mono text-sm font-bold text-[#c5a059]">
                            {formatPrice(order.priceETB)}
                          </span>
                          <p className="text-[11px] text-[#a8907f] mt-0.5">
                            {fmt(d.sellerName, { name: order.sellerName })}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#382214] rounded-xl p-3 text-xs space-y-1.5 mb-4 border border-[#5a3a24]">
                        <div className="flex items-center justify-between text-[#a8907f]">
                          <span>{d.hub.split('{name}')[0].trim()}</span>
                          <span className="text-[#f1f2f6] font-medium">{order.selectedHub}</span>
                        </div>
                        <div className="flex items-center justify-between text-[#a8907f]">
                          <span>{d.code}</span>
                          <span className="font-mono text-emerald-400 font-bold tracking-wider">
                            {order.inspectionCode}
                          </span>
                        </div>
                      </div>
                    </div>

                    {!isReleased ? (
                      <button
                        onClick={() => handleReleaseFunds(order.id, order.collectibleTitle)}
                        className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 shadow"
                      >
                        <Check className="w-4 h-4" />
                        <span>{d.verifyRelease}</span>
                      </button>
                    ) : (
                      <div className="text-center py-2 text-xs text-emerald-400 font-medium">
                        {d.dealDone}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: 2. Offers & Swaps */}
      {activeVaultTab === 'offers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#c4b19f]">
              {d.offersTitle}
            </h2>
            <span className="text-xs text-[#a8907f]">Direct Buyer-to-Seller Negotiations</span>
          </div>

          {tradeOffers.length === 0 ? (
            <div className="text-center py-12 bg-[#1e130c] rounded-2xl border border-[#473020] p-6 text-[#a8907f]">
              <Tag className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-xs">{d.noOffers}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tradeOffers.map((offer) => {
                const isPending = offer.status === 'pending';
                return (
                  <div
                    key={offer.id}
                    className="bg-[#1a1009] border border-[#473020] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={offer.buyerAvatar}
                        alt={offer.buyerName}
                        className="w-10 h-10 rounded-full object-cover border border-[#5a3a24]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#f1f2f6]">
                            {offer.buyerName}
                          </span>
                          <span className="text-[11px] text-[#a8907f]">· {offer.createdAt}</span>
                          <span
                            className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                              offer.status === 'accepted'
                                ? 'bg-emerald-950 text-emerald-400'
                                : offer.status === 'declined'
                                ? 'bg-red-950 text-red-400'
                                : 'bg-[#c5a059]/20 text-[#c5a059]'
                            }`}
                          >
                            {statusLabel(offer.status)}
                          </span>
                        </div>

                        <h4 className="text-xs font-semibold text-[#ede0d4] mt-1">
                          {fmt(d.offerFor, { title: offer.collectibleTitle })}
                        </h4>

                        <div className="text-xs text-[#c4b19f] mt-1.5">
                          {offer.type === 'cash-offer' ? (
                            <span className="flex items-center gap-1.5 font-mono text-[#f5f6f8]">
                              <Tag className="w-3.5 h-3.5 text-[#c5a059]" />
                              {fmt(d.offered, { price: formatPrice(offer.offerAmountETB || 0) })}
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 font-mono text-emerald-300">
                              <ArrowLeftRight className="w-3.5 h-3.5" />
                              {fmt(d.swapOffer, { item: offer.offeredItemTitle || '', price: formatPrice(offer.cashAdjustmentETB || 0) })}
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-[#a8907f] italic mt-1.5 max-w-lg">
                          "{offer.message}"
                        </p>
                      </div>
                    </div>

                    {isPending && (
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button
                          onClick={() => handleOfferAction(offer.id, 'accepted')}
                          className="flex-1 sm:flex-initial py-2 px-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                        >
                          {d.accept}
                        </button>
                        <button
                          onClick={() => handleOfferAction(offer.id, 'declined')}
                          className="flex-1 sm:flex-initial py-2 px-3.5 bg-[#473020] hover:bg-[#5a3a24] text-[#c4b19f] text-xs font-medium rounded-xl border border-[#5a3a24] transition-colors cursor-pointer"
                        >
                          {d.decline}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: 3. Saved Watchlist */}
      {activeVaultTab === 'saved' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#c4b19f]">
              {fmt(d.savedTitle, { n: savedCollectibles.length })}
            </h2>
            <button
              onClick={() => setActiveView('marketplace')}
              className="text-xs text-[#c5a059] hover:underline cursor-pointer"
            >
              {d.browseMore}
            </button>
          </div>

          {savedCollectibles.length === 0 ? (
            <div className="text-center py-12 bg-[#1e130c] rounded-2xl border border-[#473020] p-6 text-[#a8907f]">
              <Bookmark className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-xs">{d.noSaved}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedCollectibles.map((col) => (
                <CollectibleCard key={col.id} collectible={col} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: 4. My Listings */}
      {activeVaultTab === 'my-listings' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#c4b19f]">
              {fmt(d.myListingsTitle, { n: userListings.length })}
            </h2>
            <button
              onClick={() => setIsListModalOpen(true)}
              className="text-xs text-[#c5a059] hover:underline cursor-pointer"
            >
              {d.addListing}
            </button>
          </div>

          {userListings.length === 0 ? (
            <div className="text-center py-12 bg-[#1e130c] rounded-2xl border border-[#473020] p-6 text-[#a8907f]">
              <Plus className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-xs mb-3">{d.noListed}</p>
              <button
                onClick={() => setIsListModalOpen(true)}
                className="py-2 px-4 bg-[#c5a059] hover:bg-[#d6b068] text-[#1e130c] font-bold text-xs rounded-xl"
              >
                {d.listFirst}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {userListings.map((col) => (
                <CollectibleCard key={col.id} collectible={col} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
