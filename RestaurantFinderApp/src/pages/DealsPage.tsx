// DealsPage — Exclusive offers & promotions
// HCI: Cialdini Scarcity & Authority, Von Restorff Effect
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tag, Clock, ChevronRight, Flame } from 'lucide-react';
import clsx from 'clsx';
import { ShowMoreGrid } from '../components/ui/ShowMoreGrid';
import { ClaimDealModal } from '../components/ui/ClaimDealModal';

interface Deal {
  id: string;
  restaurantId: string;
  restaurantName: string;
  cuisine: string;
  heroImage: string;
  title: string;
  description: string;
  discount: string;
  originalPrice?: string;
  dealPrice?: string;
  validUntil: string;
  tag: 'Flash' | 'Weekend' | 'Lunch' | 'Members';
  seatsLeft?: number;
}

const DEALS: Deal[] = [
  {
    id: 'd1', restaurantId: '1', restaurantName: 'Sakura Omakase', cuisine: 'Japanese',
    heroImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    title: 'Chef\'s Table Tuesday — 20% Off',
    description: 'Enjoy the 10-course premium omakase at a special rate every Tuesday evening. Limited to 4 seats per service.',
    discount: '20% OFF', originalPrice: '$180', dealPrice: '$144',
    validUntil: 'Every Tuesday', tag: 'Flash', seatsLeft: 4,
  },
  {
    id: 'd2', restaurantId: '2', restaurantName: 'La Belle Époque', cuisine: 'French',
    heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    title: 'Weekend Lunch Formule — 3 Courses',
    description: 'Saturday and Sunday lunch: starter, plat, and dessert with a complimentary glass of Bordeaux.',
    discount: '$55 Fixed', validUntil: 'Sat & Sun · 12–3 PM', tag: 'Weekend',
  },
  {
    id: 'd3', restaurantId: '3', restaurantName: 'Spice Route', cuisine: 'Indian',
    heroImage: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
    title: 'Lunch Thali Special',
    description: 'A rotating daily thali with 6 curries, fresh naan, rice and dessert. Includes a mango lassi.',
    discount: '$18 All-In', validUntil: 'Mon–Fri · 11:30 AM–3 PM', tag: 'Lunch',
  },
  {
    id: 'd4', restaurantId: '6', restaurantName: 'Seoul Kitchen', cuisine: 'Korean',
    heroImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    title: 'Members Only — Free Banchan Upgrade',
    description: 'Epicure members receive the premium 25-banchan set (vs standard 12) at no extra cost on any KBBQ booking.',
    discount: 'Members Only', validUntil: 'Year-round', tag: 'Members', seatsLeft: 8,
  },
  {
    id: 'd5', restaurantId: '4', restaurantName: 'Trattoria Toscana', cuisine: 'Italian',
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    title: 'Early Bird Dinner — 15% Off',
    description: 'Book the 5:30 PM seating Tuesday through Thursday and receive 15% off your entire bill.',
    discount: '15% OFF', validUntil: 'Tue–Thu · 5:30 PM', tag: 'Flash',
  },
  {
    id: 'd6', restaurantId: '5', restaurantName: 'Dragon Palace', cuisine: 'Chinese',
    heroImage: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80',
    title: 'Yum Cha Weekday — Unlimited Dim Sum',
    description: 'Order as much dim sum as you like for a flat rate. Available Mon–Fri 7 AM–12 PM.',
    discount: '$28 Unlimited', validUntil: 'Mon–Fri · 7 AM–12 PM', tag: 'Lunch',
  },
];

const TAG_COLOURS: Record<Deal['tag'], string> = {
  Flash:   'bg-red-50 text-red-600 border border-red-200',
  Weekend: 'bg-blue-50 text-blue-700 border border-blue-200',
  Lunch:   'bg-amber-50 text-amber-700 border border-amber-200',
  Members: 'bg-brand-light/60 text-brand-deep border border-brand-primary/40',
};

export function DealsPage() {
  const navigate = useNavigate();
  const [filter,      setFilter]      = useState<Deal['tag'] | 'All'>('All');
  const [claimDeal,   setClaimDeal]   = useState<Deal | null>(null);
  const tags: (Deal['tag'] | 'All')[] = ['All', 'Flash', 'Weekend', 'Lunch', 'Members'];

  const shown = filter === 'All' ? DEALS : DEALS.filter(d => d.tag === filter);

  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">
      {/* Hero header */}
      <div className="bg-white border-b border-cream-border px-8 sm:px-14 lg:px-20 py-12">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3 flex items-center gap-2">
            <Flame className="w-4 h-4 text-brand-primary" /> Limited-Time Offers
          </p>
          <h1 className="text-5xl font-semibold text-ink-primary">Deals &amp; Promotions</h1>
          <p className="text-ink-secondary mt-3 text-lg max-w-xl">
            Exclusive offers from Epicure's curated restaurants — flash sales, members-only upgrades, and recurring specials.
          </p>
        </div>
      </div>

      {/* Filter chips */}
      <div className="bg-white border-b border-cream-border sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex gap-2 flex-wrap">
          {tags.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={clsx(
                'px-4 py-1.5 text-sm font-serif border transition-colors',
                filter === t
                  ? 'bg-brand-primary text-white border-brand-primary'
                  : 'bg-white text-ink-secondary border-cream-border hover:border-brand-primary hover:text-ink-primary'
              )}
            >
              {t === 'All' ? 'All Deals' : t}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <ShowMoreGrid
          items={shown}
          gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          renderItem={(deal) => (
            <article className="card overflow-hidden group hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300">
              {/* Image — clicking navigates to restaurant page */}
              <div
                className="relative h-44 overflow-hidden bg-cream-surface cursor-pointer"
                onClick={() => navigate(`/restaurant/${deal.restaurantId}`)}
                role="link"
                tabIndex={0}
                aria-label={`View ${deal.restaurantName}`}
                onKeyDown={e => e.key === 'Enter' && navigate(`/restaurant/${deal.restaurantId}`)}
              >
                <img
                  src={deal.heroImage}
                  alt={deal.restaurantName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className={clsx('absolute top-3 left-3 px-2.5 py-0.5 text-xs font-medium font-serif rounded-sm', TAG_COLOURS[deal.tag])}>
                  {deal.tag}
                </span>
                <span className="absolute bottom-3 right-3 bg-brand-primary text-white text-sm font-semibold px-3 py-1 font-serif">
                  {deal.discount}
                </span>
              </div>

              {/* Card body */}
              <div className="p-5">
                <p className="eyebrow text-xs mb-1">{deal.restaurantName} · {deal.cuisine}</p>
                <h3
                  className="text-lg font-semibold text-ink-primary group-hover:text-brand-deep transition-colors mb-2 cursor-pointer"
                  onClick={() => navigate(`/restaurant/${deal.restaurantId}`)}
                >
                  {deal.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-4 line-clamp-2">
                  {deal.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1.5 text-sm text-ink-muted">
                    <Clock className="w-3.5 h-3.5" /> {deal.validUntil}
                  </span>
                  {deal.seatsLeft && (
                    <span className="text-xs text-red-600 font-medium">
                      Only {deal.seatsLeft} spots left
                    </span>
                  )}
                </div>
                {deal.originalPrice && (
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-semibold text-brand-deep">{deal.dealPrice}</span>
                    <span className="text-sm text-ink-light line-through">{deal.originalPrice}</span>
                  </div>
                )}
                {/* Claim deal — opens the modal, NOT a navigation */}
                <button
                  onClick={() => setClaimDeal(deal)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-primary text-white
                             text-sm font-semibold font-serif hover:bg-brand-deep transition-colors duration-200
                             active:scale-95"
                  aria-label={`Claim deal: ${deal.title}`}
                >
                  <Tag className="w-3.5 h-3.5" /> Claim Deal <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          )}
          expandLabel="View All Deals"
        />
      </main>

      {/* Claim Deal Modal */}
      {claimDeal && (
        <ClaimDealModal
          deal={claimDeal}
          onClose={() => setClaimDeal(null)}
        />
      )}
    </div>
  );
}
