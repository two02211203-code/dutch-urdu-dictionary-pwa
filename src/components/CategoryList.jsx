import { useMemo, useState } from 'react';
import WordCard from './WordCard.jsx';

function CategoryList({ words, categories, favoriteIdSet, onToggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name ?? '');

  const currentCategory = categories.some((category) => category.name === selectedCategory)
    ? selectedCategory
    : categories[0]?.name;

  const visibleWords = useMemo(
    () => words.filter((word) => word.category === currentCategory),
    [words, currentCategory]
  );

  return (
    <section className="content-section" aria-labelledby="categories-heading">
      <div className="section-header compact">
        <div>
          <p className="eyebrow">Browse by topic</p>
          <h1 id="categories-heading">Categories</h1>
        </div>
      </div>

      <div className="category-scroll" aria-label="Word categories">
        {categories.map((category) => (
          <button
            key={category.name}
            type="button"
            className={category.name === currentCategory ? 'active' : ''}
            onClick={() => setSelectedCategory(category.name)}
          >
            <span>{category.name}</span>
            <strong>{category.count}</strong>
          </button>
        ))}
      </div>

      <div className="result-header">
        <div>
          <h2>{currentCategory}</h2>
          <p>{visibleWords.length} words</p>
        </div>
      </div>

      <div className="word-list">
        {visibleWords.map((word) => (
          <WordCard
            key={word.id}
            word={word}
            isFavorite={favoriteIdSet.has(word.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default CategoryList;
