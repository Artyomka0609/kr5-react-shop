import { TextField } from '@mui/material'

export default function FormField({ name, label, value, error, onChange, type = 'text', autoComplete }) {
  const comment = name === 'comment'
  return <TextField id={'order-' + name} name={name} type={type} label={label}
    autoComplete={autoComplete} value={value} onChange={onChange}
    required={!comment} fullWidth multiline={comment} minRows={comment ? 3 : undefined}
    error={Boolean(error)} helperText={error}
    slotProps={{ htmlInput: { maxLength: comment ? 1000 : 150 } }} />
}
