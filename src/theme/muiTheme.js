import { createTheme } from '@mui/material/styles'
import { ruRU } from '@mui/material/locale'

export function makeTheme(dark) {
  return createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: { main: dark ? '#b1d89f' : '#204e3a' },
      background: { default: dark ? '#141c18' : '#f7f8f4', paper: dark ? '#1b2720' : '#ffffff' },
      text: { primary: dark ? '#edf3ea' : '#172520', secondary: dark ? '#b2c1b5' : '#506057' },
    },
    typography: {
      fontFamily: 'Manrope, Arial, sans-serif',
      button: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 44, paddingInline: 18 } } },
      MuiIconButton: { defaultProps: { color: 'inherit' } },
    },
  }, ruRU)
}
