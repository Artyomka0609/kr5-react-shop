import { FormControl, TextField, Select, InputLabel, MenuItem, Checkbox, FormControlLabel, Button, InputAdornment } from '@mui/material'
import { Search } from 'lucide-react'

export default function CatalogControls({ filters, categories, change, reset }) {
  return <section className="controls" aria-label="Фильтры каталога">
    <h2>Фильтры</h2>
    <TextField type="search" label="Поиск по названию" value={filters.query}
      onChange={event => change('query', event.target.value)}
      slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search size={18} /></InputAdornment> } }} />
    <FormControl>
      <InputLabel id="category">Категория</InputLabel>
      <Select labelId="category" label="Категория" value={filters.category || 'all'}
        onChange={event => change('category', event.target.value === 'all' ? '' : event.target.value)}>
        <MenuItem value="all">Все категории</MenuItem>
        {categories.map(category => <MenuItem key={category} value={category}>{category}</MenuItem>)}
      </Select>
    </FormControl>
    <FormControl>
      <InputLabel id="sort">Сортировка</InputLabel>
      <Select labelId="sort" label="Сортировка" value={filters.sort} onChange={event => change('sort', event.target.value)}>
        <MenuItem value="default">По умолчанию</MenuItem>
        <MenuItem value="asc">Сначала дешевле</MenuItem>
        <MenuItem value="desc">Сначала дороже</MenuItem>
        <MenuItem value="name">По названию</MenuItem>
      </Select>
    </FormControl>
    <FormControlLabel control={<Checkbox checked={filters.available} onChange={event => change('available', event.target.checked)} />} label="В наличии" />
    <Button onClick={reset}>Сбросить</Button>
  </section>
}
