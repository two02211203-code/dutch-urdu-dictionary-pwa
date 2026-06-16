import { Heart } from 'lucide-react';
import WordCard from './WordCard.jsx';

function Favorites({ words, favoriteIdSet, onToggleFavorite }) {
  return (
    <section className="content-section" aria-labelledby="favorites-heading">
      <div className="section-header compact">
        <div>
          <p className="eyebrow">Saved words</p>
          <h1 id="favorites-heading">Favorites</h1>
        </div>
      </div>

      {words.length > 0 ? (
        <div className="word-list">
          {words.map((word) => (
            <WordCard
              key={word.id}
              word={word}
              isFavorite={favoriteIdSet.has(word.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={38} aria-hidden="true" />
          <h2>No favorites yet</h2>
          <p>Tap the heart on any word card to keep it here for offline study.</p>
        </div>
      )}
    </section>
  );
}

export default Favorites;
