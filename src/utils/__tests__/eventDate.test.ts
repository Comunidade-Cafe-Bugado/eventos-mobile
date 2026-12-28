import {
  brasiliaInstant,
  civilDateToLocalDate,
  compareByDate,
  formatLongDate,
  formatShortDate,
  isPastDate,
  localDateToCivilDate,
  parseEventDate,
  parseEventTime,
  today,
} from '../eventDate'

describe('parseEventDate', () => {
  it.each([
    ['24/08/2027', '2027-08-24'],
    [' 1/2/2027 ', '2027-02-01'],
    ['2027-08-24', '2027-08-24'],
    ['29/02/2028', '2028-02-29'],
    ['2027-08-24T19:00:00', '2027-08-24'],
    // 01:00 UTC ainda é o dia anterior em Brasília.
    ['2027-08-24T01:00:00Z', '2027-08-23'],
  ])('converte %s', (input, expected) => expect(parseEventDate(input)).toBe(expected))

  it.each([
    '31/02/2027',
    '29/02/2027',
    '00/01/2027',
    '12/13/2027',
    'a definir',
    '',
    null,
    undefined,
  ])('recusa %s', (input) => expect(parseEventDate(input)).toBeNull())
})

describe('parseEventTime', () => {
  it.each([
    ['09:00', '09:00'],
    ['9h30', '09:30'],
    ['19:00:00', '19:00'],
    ['24:00', null],
    ['12:60', null],
    ['à tarde', null],
    [null, null],
  ])('%s vira %s', (input, expected) => expect(parseEventTime(input)).toBe(expected))
})

describe('virada do dia em Brasília', () => {
  it('só muda às 03:00 UTC', () => {
    expect(today(new Date('2026-12-28T02:59:59Z'))).toBe('2026-12-27')
    expect(today(new Date('2026-12-28T03:00:00Z'))).toBe('2026-12-28')
  })

  it('um evento de hoje não é passado', () => {
    expect(isPastDate('2026-12-28', '2026-12-28')).toBe(false)
    expect(isPastDate('2026-12-27', '2026-12-28')).toBe(true)
    expect(isPastDate(null, '2026-12-28')).toBe(false)
  })
})

it('ordena por data e horário, com data desconhecida no fim', () => {
  const items = [
    { date: null, time: '08:00' },
    { date: '2027-01-02', time: '08:00' },
    { date: '2027-01-01', time: '19:00' },
    { date: '2027-01-01', time: null },
  ]
  expect([...items].sort(compareByDate)).toEqual([items[3], items[2], items[1], items[0]])
})

it('formata em português', () => {
  expect(formatShortDate('2026-12-29')).toBe('29/12/2026')
  expect(formatLongDate('2026-12-29')).toBe('terça-feira, 29 de dezembro de 2026')
})

it('usa o horário de Brasília no instante do evento', () => {
  expect(brasiliaInstant('2026-12-29', '22:00').toISOString()).toBe('2026-12-30T01:00:00.000Z')
})

it('ida e volta pelo seletor nativo preserva o dia', () => {
  expect(localDateToCivilDate(civilDateToLocalDate('2027-10-17'))).toBe('2027-10-17')
})
