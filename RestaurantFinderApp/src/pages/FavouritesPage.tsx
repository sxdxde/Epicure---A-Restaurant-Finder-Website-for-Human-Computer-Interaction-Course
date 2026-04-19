// FavouritesPage — shows all saved restaurants
import { useNavigate } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { useFavourites } from '../context/FavouritesContext';
import { RestaurantCard } from '../components/search/RestaurantCard';
import { Button } from '../components/ui/Button';
import { ShowMoreGrid } from '../components/ui/ShowMoreGrid';

export function FavouritesPage() {
  const { ids } = useFavourites();
  const navigate  = useNavigate();
  const favourites = RESTAURANTS.filter(r => ids.has(r.id));

  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">
      {/* Header */}
      <div className="bg-white border-b border-cream-border px-8 sm:px-14 lg:px-20 py-10">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Your Collection</p>
          <h1 className="text-5xl font-semibold text-ink-primary flex items-center gap-3">
            <Heart className="w-9 h-9 fill-brand-primary text-brand-primary" />
            Saved Restaurants
          </h1>
          <p className="text-ink-secondary mt-3 text-lg">
            {favourites.length} restaurant{favourites.length !== 1 ? 's' : ''} saved to your collection
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {favourites.length === 0 ? (
          <div className="text-center py-28">
            <div className="w-16 h-16 bg-cream-surface border border-cream-border flex items-center justify-center mx-auto mb-6">
              <Heart className="w-7 h-7 text-ink-light" />
            </div>
            <h2 className="text-2xl font-semibold text-ink-primary mb-3">No saved restaurants yet</h2>
            <p className="text-ink-muted mb-8 text-lg max-w-sm mx-auto">
              Tap the heart ♥ on any restaurant card to save it to your collection.
            </p>
            <Button onClick={() => navigate('/search')}>
              <Search className="w-4 h-4" /> Discover Restaurants
            </Button>
          </div>
        ) : (
          <ShowMoreGrid
            items={favourites}
            gridClassName="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
            renderItem={(r) => <RestaurantCard restaurant={r} view="grid" />}
            expandLabel="Show All Saved"
          />
        )}
      </main>
    </div>
  );
}
