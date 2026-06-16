import { Clock3, Search, Trash2 } from 'lucide-react';

function RecentSearches({ recentSearches, onSelectSearch, onClear }) {
  return (
    <section className="content-section" aria-labelledby="recent-heading">
      <div className="section-header compact">
        <div>
          <p className="eyebrow">Search history</p>
          <h1 id="recent-heading">Recent</h1>
        </div>

        {recentSearches.length > 0 && (
          <button className="clear-button" type="button" onClick={onClear}>
            <Trash2 size={17} aria-hidden="true" />
            Clear
          </button>
        )}
      </div>

      {recentSearches.length > 0 ? (
        <div className="recent-list">
          {recentSearches.map((term) => (
            <button key={term} type="button" onClick={() => onSelectSearch(term)}>
              <Search size={18} aria-hidden="true" />
              <span>{term}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Clock3 size={38} aria-hidden="true" />
          <h2>No recent searches</h2>
          <p>Search for a Dutch word and it will appear here.</p>
        </div>
      )}
    </section>
  );
}

export default RecentSearches;
