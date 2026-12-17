import { Search } from 'lucide-react'

export default function CatalogControls({ filters, categories, change, reset, count, total, invalidRange }) {
  return <section className="controls" aria-label="Фильтры каталога">
    <div className="control-band">
      <div className="categories" role="group" aria-label="Категория">
        {['', ...categories].map(category =>
          <button key={category} aria-pressed={filters.category === category}
            onClick={() => change('category', category)}>{category || 'Все товары'}</button>)}
      </div>
      <label className="catalog-search">
        <Search size={16} />
        <input type="search" aria-label="Поиск по названию" placeholder="Поиск по названию"
          value={filters.query} onChange={event => change('query', event.target.value)} />
      </label>
    </div>
    <div className="price-filter" role="group" aria-label="Бюджет">
      <span>Цена, ₽</span>
      {['min', 'max'].map(key =>
        <label key={key}>{key === 'min' ? 'От' : 'До'}
          <input inputMode="numeric" value={filters[key]} maxLength={9}
            aria-label={key === 'min' ? 'Минимальная цена' : 'Максимальная цена'}
            aria-invalid={invalidRange} aria-describedby={invalidRange ? 'range-error' : undefined}
            placeholder={key === 'min' ? '0' : 'Без лимита'}
            onChange={event => {
              const value = event.target.value.replace(/\s/g, '')
              if (/^\d*$/.test(value)) change(key, value)
            }} />
        </label>)}
    </div>
    {invalidRange && <p id="range-error" role="alert">Минимальная цена не может быть выше максимальной.</p>}
    <div className="result-bar">
      <span role="status">Найдено {count} из {total}</span>
      <label><input type="checkbox" checked={filters.available}
        onChange={event => change('available', event.target.checked)} />В наличии</label>
      <button onClick={reset}>Сбросить</button>
      <label className="sort"><span>Сортировка</span>
        <select aria-label="Сортировка" value={filters.sort} onChange={event => change('sort', event.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
          <option value="name">По названию</option>
        </select>
      </label>
    </div>
  </section>
}
