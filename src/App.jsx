import { useMemo, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import dictionary from './data/dictionary.json';
import SearchBar from './components/SearchBar.jsx';
import WordCard from './components/WordCard.jsx';
import BottomNav from './components/BottomNav.jsx';
import CategoryList from './components/CategoryList.jsx';
import Favorites from './components/Favorites.jsx';
import RecentSearches from './components/RecentSearches.jsx';
import {
  addRecentSearch,
  clearRecentSearches,
  getFavoriteIds,
  getRecentSearches,
  toggleFavoriteId
} from './utils/storage.js';

const normalize = (value) => value.toLocaleLowerCase('nl-NL').trim();

function App() {
  const [activeTab, setActiveTab] = useState('search');
  const [query, setQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState(() => getFavoriteIds());
  const [recentSearches, setRecentSearches] = useState(() => getRecentSearches());

  const favoriteIdSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const categories = useMemo(() => {
    const totals = dictionary.reduce((acc, word) => {
      acc[word.category] = (acc[word.category] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(totals)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const searchResults = useMemo(() => {
    const cleanQuery = normalize(query);

    if (!cleanQuery) {
      return dictionary.filter((word) => word.level === 'A1').slice(0, 10);
    }

    return dictionary
      .filter((word) => normalize(word.dutch).includes(cleanQuery))
      .sort((a, b) => {
        const aWord = normalize(a.dutch);
        const bWord = normalize(b.dutch);
        const aStarts = aWord.startsWith(cleanQuery);
        const bStarts = bWord.startsWith(cleanQuery);

        if (aStarts !== bStarts) {
          return aStarts ? -1 : 1;
        }

        return aWord.localeCompare(bWord, 'nl-NL');
      });
  }, [query]);

  const favoriteWords = useMemo(
    () => dictionary.filter((word) => favoriteIdSet.has(word.id)),
    [favoriteIdSet]
  );

  const handleSearchSubmit = (term) => {
    const cleanTerm = term.trim();

    setQuery(cleanTerm);
    setActiveTab('search');

    if (cleanTerm) {
      setRecentSearches(addRecentSearch(cleanTerm));
    }
  };

  const handleRecentSelect = (term) => {
    setQuery(term);
    setActiveTab('search');
    setRecentSearches(addRecentSearch(term));
  };

  const handleClearRecent = () => {
    setRecentSearches(clearRecentSearches());
  };

  const handleToggleFavorite = (wordId) => {
    setFavoriteIds(toggleFavoriteId(wordId));
  };

  const renderSearch = () => (
    <section className="content-section" aria-labelledby="search-heading">
      <div className="section-header">
        <div>
          <p className="eyebrow">Dutch to English, Urdu, Roman Urdu</p>
          <h1 id="search-heading">Dutch Urdu Dictionary</h1>
        </div>
        <div className="offline-pill" title="Works after first load when installed or cached">
          <Sparkles size={16} aria-hidden="true" />
          Offline ready
        </div>
      </div>

      <SearchBar value={query} onChange={setQuery} onSubmit={handleSearchSubmit} />

      {!query && (
        <div className="quick-panel" aria-label="Dictionary summary">
          <div>
            <strong>{dictionary.length}</strong>
            <span>Words</span>
          </div>
          <div>
            <strong>{categories.length}</strong>
            <span>Categories</span>
          </div>
          <div>
            <strong>{favoriteIds.length}</strong>
            <span>Favorites</span>
          </div>
        </div>
      )}

      <div className="result-header">
        <div>
          <h2>{query ? 'Search results' : 'Starter words'}</h2>
          <p>{query ? `${searchResults.length} match${searchResults.length === 1 ? '' : 'es'}` : 'A1 words to begin with'}</p>
        </div>
      </div>

      <div className="word-list">
        {searchResults.length > 0 ? (
          searchResults.map((word) => (
            <WordCard
              key={word.id}
              word={word}
              isFavorite={favoriteIdSet.has(word.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))
        ) : (
          <div className="empty-state">
            <BookOpen size={36} aria-hidden="true" />
            <h2>No Dutch word found</h2>
            <p>Try the first letters of a Dutch word, for example “af”, “huis”, or “werk”.</p>
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div className="app-shell">
      <main className="app-main">
        {activeTab === 'search' && renderSearch()}
        {activeTab === 'categories' && (
          <CategoryList
            words={dictionary}
            categories={categories}
            favoriteIdSet={favoriteIdSet}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
        {activeTab === 'favorites' && (
          <Favorites words={favoriteWords} favoriteIdSet={favoriteIdSet} onToggleFavorite={handleToggleFavorite} />
        )}
        {activeTab === 'recent' && (
          <RecentSearches
            recentSearches={recentSearches}
            onSelectSearch={handleRecentSelect}
            onClear={handleClearRecent}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}

export default App;
