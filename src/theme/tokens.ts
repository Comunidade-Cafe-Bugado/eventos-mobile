import type { TextStyle } from 'react-native'

/** Escala oficial do portal (src/theme/tokens/colors.json). */
export const violet = {
  50: '#F6ECFD',
  200: '#D6B9FE',
  350: '#A040E0',
  500: '#8D0DE3',
  600: '#5A0894',
  750: '#3A0564',
  950: '#1E002F',
} as const

export type Colors = {
  background: string
  surface: string
  text: string
  textMuted: string
  border: string
  /** Fundo de botões e do canhoto do cartão. */
  action: string
  onAction: string
  /** Ação ou destaque em forma de texto ou ícone. */
  accent: string
  accentSoft: string
  error: string
}

export const lightColors: Colors = {
  background: violet[50],
  surface: '#FFFFFF',
  text: '#1E293B',
  textMuted: '#475569',
  border: '#DCCBEA',
  action: violet[500],
  onAction: '#FFFFFF',
  accent: violet[600],
  accentSoft: '#EBD9FA',
  error: '#B42318',
}

export const darkColors: Colors = {
  background: violet[950],
  surface: '#2C0A42',
  text: '#F1F5F9',
  textMuted: '#BDB0CB',
  border: '#53306D',
  action: violet[500],
  onAction: '#FFFFFF',
  accent: violet[200],
  accentSoft: violet[750],
  error: '#FFB4AB',
}

/** Múltiplos de 4. */
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const
export const radius = { control: 8, card: 12 } as const
/** Alvo de toque mínimo recomendado no Android. */
export const TOUCH_TARGET = 48

const font = {
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  bold: 'DMSans_700Bold',
} as const

export const type = {
  title: { fontFamily: font.bold, fontSize: 28, lineHeight: 34, letterSpacing: -0.6 },
  heading: { fontFamily: font.bold, fontSize: 20, lineHeight: 26, letterSpacing: -0.3 },
  cardTitle: { fontFamily: font.bold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: font.regular, fontSize: 16, lineHeight: 24 },
  label: { fontFamily: font.medium, fontSize: 14, lineHeight: 20 },
  button: { fontFamily: font.bold, fontSize: 16, lineHeight: 22 },
  bold: { fontFamily: font.bold },
} as const satisfies Record<string, TextStyle>
