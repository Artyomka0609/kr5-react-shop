import { Alert, Button, Skeleton } from '@mui/material'

export default function RequestState({ request }) {
  if (request.error) return <div className="wrap loading">
    <Alert severity="error" action={<Button onClick={request.retry}>Повторить</Button>}>{request.error}</Alert>
  </div>
  return <div className="wrap loading" role="status" aria-label="Загрузка товаров">
    <Skeleton height={60} width="45%" />
    <Skeleton variant="rounded" height={320} />
  </div>
}
