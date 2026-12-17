import { useState } from 'react'
import { Button } from '@mui/material'
import { Link2 } from 'lucide-react'

export default function ShareProduct() {
  const [status, setStatus] = useState('')
  const url = window.location.origin + window.location.pathname

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  return <div className="share">
    <Button startIcon={<Link2 size={18} />} onClick={copy}>Скопировать ссылку</Button>
    <span role="status">{status === 'copied' && 'Ссылка скопирована'}</span>
    {status === 'manual' && <label>Скопируйте ссылку вручную
      <input readOnly value={url} onFocus={event => event.target.select()} />
    </label>}
  </div>
}
