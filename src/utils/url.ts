import { env } from '@/config/env'

function parse(value: string | null | undefined): URL | null {
  const text = value?.trim()
  if (!text) return null
  try {
    return new URL(/^www\./i.test(text) ? `https://${text}` : text)
  } catch {
    return null
  }
}

/** Devolve a URL só quando o esquema é seguro para abrir fora do app. */
export function toSafeExternalUrl(value: string | null | undefined): string | null {
  const url = parse(value)
  if (!url) return null
  if (url.protocol === 'mailto:') return url.href
  const isWeb = url.protocol === 'https:' || url.protocol === 'http:'
  return isWeb && url.hostname ? url.href : null
}

/** Imagens só por HTTPS: o Android bloqueia tráfego sem criptografia por padrão. */
export function toImageUrl(value: string | null | undefined): string | null {
  const url = parse(value)
  return url?.protocol === 'https:' && url.hostname ? url.href : null
}

export const eventPublicUrl = (slug: string) => `${env.siteUrl}/eventos/${encodeURIComponent(slug)}`
