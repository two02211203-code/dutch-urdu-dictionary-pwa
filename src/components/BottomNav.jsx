import { Clock3, Grid3X3, Heart, Search } from 'lucide-react';

const tabs = [
  { id: 'search', label: 'Search', icon: Search },
  { id: 'categories', label: 'Categories', icon: Grid3X3 },
  { id: 'favorites', label: 'Favorites', icon: Heart },
  { id: 'recent', label: 'Recent', icon: Clock3 }
];

function BottomNav({ activeTab, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            className={active ? 'active' : ''}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={21} aria-hidden="true" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;
