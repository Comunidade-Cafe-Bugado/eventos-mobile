/**
 * Datas de evento são datas civis brasileiras, não instantes. Guardamos como
 * 'YYYY-MM-DD': comparar e ordenar é comparar texto, e o fuso do aparelho nunca
 * desloca o dia.
 */
export type CivilDate = string

export const EVENT_TIME_ZONE = 'America/Sao_Paulo'
// O Brasil não adota horário de verão desde 2019, então Brasília é sempre UTC-3.
const BRASILIA_OFFSET = '-03:00'

const WEEKDAYS = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
] as const
const MONTHS = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const

const pad = (value: number) => String(value).padStart(2, '0')

function toCivilDate(year: number, month: number, day: number): CivilDate | null {
  const date = new Date(Date.UTC(year, month - 1, day))
  const isReal =
    year >= 1000 &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  return isReal ? `${year}-${pad(month)}-${pad(day)}` : null
}

const brasiliaDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: EVENT_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Dia civil em Brasília no instante informado. */
export function civilDateInBrasilia(instant: Date): CivilDate {
  const parts = brasiliaDay.formatToParts(instant)
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

export const today = (now: Date = new Date()): CivilDate => civilDateInBrasilia(now)

/** Aceita DD/MM/YYYY, YYYY-MM-DD e ISO 8601 com fuso. Datas impossíveis viram `null`. */
export function parseEventDate(value: string | null | undefined): CivilDate | null {
  const text = value?.trim()
  if (!text) return null

  const br = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text)
  if (br) return toCivilDate(Number(br[3]), Number(br[2]), Number(br[1]))

  // Sem fuso explícito, a parte da data já é a data civil.
  const iso = /^(\d{4})-(\d{2})-(\d{2})(T[\d:.]+(Z|[+-]\d{2}:?\d{2})?)?$/.exec(text)
  if (!iso) return null
  const civil = toCivilDate(Number(iso[1]), Number(iso[2]), Number(iso[3]))
  if (!civil || !iso[5]) return civil
  const instant = new Date(text)
  return Number.isNaN(instant.getTime()) ? null : civilDateInBrasilia(instant)
}

export function parseEventTime(value: string | null | undefined): string | null {
  const match = /^(\d{1,2})[:h](\d{2})(?::\d{2})?$/i.exec(value?.trim() ?? '')
  if (!match) return null
  const hours = Number(match[1])
  const minutes = Number(match[2])
  return hours > 23 || minutes > 59 ? null : `${pad(hours)}:${pad(minutes)}`
}

export function civilDateParts(date: CivilDate) {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number)
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()] ?? ''
  const monthName = MONTHS[month - 1] ?? ''
  return { year, month, day, weekday, monthName }
}

/** 29/12/2026 */
export function formatShortDate(date: CivilDate): string {
  const { year, month, day } = civilDateParts(date)
  return `${pad(day)}/${pad(month)}/${year}`
}

/** terça-feira, 29 de dezembro de 2026 */
export function formatLongDate(date: CivilDate): string {
  const { year, day, weekday, monthName } = civilDateParts(date)
  return `${weekday}, ${day} de ${monthName} de ${year}`
}

export const isPastDate = (date: CivilDate | null, reference: CivilDate = today()) =>
  date !== null && date < reference

type Dated = { date: CivilDate | null; time: string | null }

/** Ordem cronológica; sem horário vem antes no mesmo dia e sem data vai para o fim. */
export function compareByDate(a: Dated, b: Dated): number {
  const key = (item: Dated) => `${item.date ?? '9999-99-99'}T${item.time ?? ''}`
  const keyA = key(a)
  const keyB = key(b)
  return keyA < keyB ? -1 : keyA > keyB ? 1 : 0
}

/** Instante real do evento, a partir da data e hora de Brasília. */
export const brasiliaInstant = (date: CivilDate, time: string) =>
  new Date(`${date}T${time}:00${BRASILIA_OFFSET}`)

/** Conversões para o seletor nativo, que trabalha com o fuso do aparelho. */
export function civilDateToLocalDate(date: CivilDate): Date {
  const { year, month, day } = civilDateParts(date)
  return new Date(year, month - 1, day, 12)
}

export const localDateToCivilDate = (date: Date): CivilDate =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
