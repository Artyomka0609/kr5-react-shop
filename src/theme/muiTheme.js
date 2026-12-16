import { createTheme } from '@mui/material/styles'
import { ruRU } from '@mui/material/locale'

export function makeTheme(dark) {
  return createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: { main: dark ? '#add7be' : '#18563e' },
      background: { default: dark ? '#131815' : '#ffffff', paper: dark ? '#1e2621' : '#ffffff' },
      text: { primary: dark ? '#f5f8f6' : '#17201c', secondary: dark ? '#b6c1ba' : '#5d6862' },
    },
    typography: {
      fontFamily: 'Manrope, Arial, sans-serif',
      button: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 44, paddingInline: 18 } } },
      MuiIconButton: { defaultProps: { color: 'inherit' } },
    },
  }, ruRU)
}
