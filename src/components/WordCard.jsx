import { Heart, Volume2 } from 'lucide-react';
import { isSpeechSupported, speakDutch } from '../utils/speech.js';

function WordCard({ word, isFavorite, onToggleFavorite }) {
  const speechAvailable = isSpeechSupported();

  return (
    <article className="word-card">
      <div className="word-card-top">
        <div>
          <div className="meta-row">
            <span className="level-badge">{word.level}</span>
            <span className="category-badge">{word.category}</span>
          </div>
          <h2 lang="nl">{word.dutch}</h2>
        </div>

        <div className="card-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => speakDutch(word.dutch)}
            disabled={!speechAvailable}
            title="Listen to Dutch word"
            aria-label={`Listen to ${word.dutch}`}
          >
            <Volume2 size={20} aria-hidden="true" />
          </button>
          <button
            className={`icon-button favorite-button ${isFavorite ? 'active' : ''}`}
            type="button"
            onClick={() => onToggleFavorite(word.id)}
            title={isFavorite ? 'Remove favorite' : 'Add favorite'}
            aria-label={isFavorite ? `Remove ${word.dutch} from favorites` : `Add ${word.dutch} to favorites`}
          >
            <Heart size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="meaning-grid">
        <div>
          <span>English</span>
          <p>{word.english}</p>
        </div>
        <div>
          <span>Urdu</span>
          <p className="urdu-text" lang="ur" dir="rtl">
            {word.urdu}
          </p>
        </div>
        <div>
          <span>Roman Urdu</span>
          <p>{word.romanUrdu}</p>
        </div>
      </div>

      <div className="example-box">
        <div className="example-heading">
          <span>Example</span>
          <button
            className="icon-button small"
            type="button"
            onClick={() => speakDutch(word.exampleDutch)}
            disabled={!speechAvailable}
            title="Listen to Dutch sentence"
            aria-label={`Listen to example sentence for ${word.dutch}`}
          >
            <Volume2 size={17} aria-hidden="true" />
          </button>
        </div>
        <p lang="nl" className="example-dutch">
          {word.exampleDutch}
        </p>
        <p>{word.exampleEnglish}</p>
        <p className="urdu-text" lang="ur" dir="rtl">
          {word.exampleUrdu}
        </p>
      </div>
    </article>
  );
}

export default WordCard;
