import { CATEGORIES } from '../data/types';
import './CategoryFilter.css';

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter by category">
      <button
        className={`category-filter-btn ${selected === '' ? 'active' : ''}`}
        onClick={() => onChange('')}
        aria-pressed={selected === ''}
      >
        All
      </button>
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          className={`category-filter-btn ${selected === cat ? 'active' : ''}`}
          onClick={() => onChange(cat)}
          aria-pressed={selected === cat}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
