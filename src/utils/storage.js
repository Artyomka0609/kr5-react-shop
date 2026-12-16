export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('shopproject.5.' + key)) ?? fallback
  } catch {
    return fallback
  }
}

export function write(key, data) {
  const name = 'shopproject.5.' + key
  try {
    if (data === null) localStorage.removeItem(name)
    else localStorage.setItem(name, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
