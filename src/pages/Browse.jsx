import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { ItemGrid } from '../components/ItemCard';
import { SearchBar } from '../components/UI';
import { categories, locations, filterItems, statusLabel } from '../utils/items';
const defaults = { q: '', status: '', category: '', location: '', date: '', sort: 'newest' };
export default function Browse({ items }) {
  const [params] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...defaults,
    ...Object.fromEntries([...params].filter(([k]) => k in defaults))
  }));
  const change = (key, value) => setFilters(f => ({ ...f, [key]: value }));
  const results = filterItems(items, filters);
  return (
    <section className="wrap section">
      <span className="eyebrow">استكشف دليل المفقودات</span>
      <h1>تصفح المفقودات</h1>
      <p className="muted">ابحث في البلاغات الجامعية واستعد أغراضك.</p>
      <SearchBar value={filters.q} onChange={v => change('q', v)} />
      <div className="browse-layout">
        <aside className="filter-panel">
          <div className="section-heading">
            <h3>
              <SlidersHorizontal size={18} /> خيارات التصفية
            </h3>
            <button className="text-button" onClick={() => setFilters(defaults)}>
              مسح التصفية
            </button>
          </div>
          {[
            ['status', 'الحالة', ['Lost', 'Found', 'Returned']],
            ['category', 'التصنيف', categories],
            ['location', 'الموقع الجامعي', locations]
          ].map(([key, label, values]) => (
            <label key={key}>
              {label}
              <select value={filters[key]} onChange={e => change(key, e.target.value)}>
                <option value="">الكل</option>
                {values.map(v => (
                  <option key={v} value={v}>
                    {statusLabel(v)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <label>
            البلاغات منذ تاريخ
            <input
              type="date"
              value={filters.date}
              onChange={e => change('date', e.target.value)}
            />
          </label>
        </aside>
        <div>
          <div className="results-header">
            <strong>{results.length} نتيجة</strong>
            <label>
              الترتيب حسب{' '}
              <select value={filters.sort} onChange={e => change('sort', e.target.value)}>
                <option value="newest">الأحدث أولًا</option>
                <option value="oldest">الأقدم أولًا</option>
              </select>
            </label>
          </div>
          <ItemGrid items={results} />
        </div>
      </div>
    </section>
  );
}
