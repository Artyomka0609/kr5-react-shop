export const blank = { name: '', email: '', phone: '', comment: '' }

export function restoreDraft(saved) {
  const draft = { ...blank }
  for (const key of Object.keys(draft)) {
    if (typeof saved?.[key] === 'string') draft[key] = saved[key]
  }
  return draft
}

export function validate(data) {
  const errors = {}
  if (data.name.trim().length < 2) errors.name = 'Введите имя, минимум два символа'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Введите адрес в формате name@example.ru'
  const phone = data.phone.trim()
  if (!/^\+?[\d\s()-]+$/.test(phone) || !/^[78]\d{10}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите 11 цифр номера, начиная с 7 или 8'
  }
  const comment = data.comment.trim()
  if (comment && comment.length < 10) errors.comment = 'Введите хотя бы 10 символов или оставьте поле пустым'
  return errors
}
