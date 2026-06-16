const FAVORITES_KEY = 'dutch-urdu:favorites';
const RECENT_KEY = 'dutch-urdu:recent-searches';
const MAX_RECENT_SEARCHES = 12;

const canUseStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const readArray = (key) => {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const value = window.localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeArray = (key, value) => {
  if (!canUseStorage()) {
    return value;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in private browsing modes.
  }

  return value;
};

export const getFavoriteIds = () =>
  readArray(FAVORITES_KEY)
    .map(Number)
    .filter((id) => Number.isInteger(id));

export const toggleFavoriteId = (wordId) => {
  const favorites = getFavoriteIds();
  const nextFavorites = favorites.includes(wordId)
    ? favorites.filter((id) => id !== wordId)
    : [...favorites, wordId];

  return writeArray(FAVORITES_KEY, nextFavorites);
};

export const getRecentSearches = () =>
  readArray(RECENT_KEY)
    .map((term) => String(term).trim())
    .filter(Boolean);

export const addRecentSearch = (term) => {
  const cleanTerm = String(term).trim();

  if (!cleanTerm) {
    return getRecentSearches();
  }

  const existing = getRecentSearches().filter(
    (item) => item.toLocaleLowerCase('nl-NL') !== cleanTerm.toLocaleLowerCase('nl-NL')
  );
  const nextRecent = [cleanTerm, ...existing].slice(0, MAX_RECENT_SEARCHES);

  return writeArray(RECENT_KEY, nextRecent);
};

export const clearRecentSearches = () => writeArray(RECENT_KEY, []);
