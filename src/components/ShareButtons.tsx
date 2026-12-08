import React, { useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

interface Props {
  itemId: string;
  title: string;
  price: string;
}

/** Real share links for a listing (Telegram, Facebook, WhatsApp) plus copy-link. */
export const ShareButtons: React.FC<Props> = ({ itemId, title, price }) => {
  const { t } = useMarketplace();
  const [copied, setCopied] = useState(false);
  const url = (() => {
    try {
      const u = new URL(window.location.href);
      u.search = '';
      u.hash = '';
      u.searchParams.set('item', itemId);
      return u.toString();
    } catch {
      return window.location.href;
    }
  })();
  const text = `${title} — ${price}`;
  const enc = encodeURIComponent;
  const links = [
    { name: 'Telegram', href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}`, cls: 'bg-[#229ED9] hover:bg-[#1b8cc2]' },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, cls: 'bg-[#1877F2] hover:bg-[#1468d6]' },
    { name: 'WhatsApp', href: `https://wa.me/?text=${enc(`${text} ${url}`)}`, cls: 'bg-[#1a7f3c] hover:bg-[#156b32]' },
  ];

  const copy = () => {
    navigator.clipboard
      ?.writeText(url)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((l) => (
        <a
          key={l.name}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-bold ${l.cls}`}
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          {l.name}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 dark:border-[#5a3a24] text-slate-700 dark:text-[#e4d4c4] hover:bg-slate-100 dark:hover:bg-[#2d1c12] cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
        {copied ? t.share.copied : t.share.copy}
      </button>
    </div>
  );
};
