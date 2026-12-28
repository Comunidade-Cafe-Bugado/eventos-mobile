import { createEventInCalendarAsync } from 'expo-calendar/legacy'

import { eventItem } from '@/test/fixtures'

import { buildCalendarEntry, openCalendarForm } from '../calendar'

it('usa o fuso de Brasília e a duração padrão', () => {
  const entry = buildCalendarEntry(eventItem())
  expect(entry).toMatchObject({
    allDay: false,
    timeZone: 'America/Sao_Paulo',
    location: 'Rua das Flores, 10, Recife, PE',
  })
  expect(entry?.startDate.toISOString()).toBe('2099-03-10T22:00:00.000Z')
  expect(entry?.endDate.toISOString()).toBe('2099-03-11T00:00:00.000Z')
  expect(entry?.notes).toContain('https://eventos.cafebugado.com.br/eventos/encontro-de-react')
})

it('sem horário vira evento de dia inteiro', () => {
  const entry = buildCalendarEntry(eventItem({ time: null }))
  expect(entry).toMatchObject({ allDay: true, timeZone: 'UTC' })
  expect(entry?.startDate.toISOString()).toBe('2099-03-10T00:00:00.000Z')
})

it('evento online leva o link como local', () => {
  expect(buildCalendarEntry(eventItem({ mode: 'Online' }))?.location).toBe(
    'https://example.com/inscricao'
  )
})

it('não abre o calendário sem data válida', async () => {
  await expect(openCalendarForm(eventItem({ date: null }))).rejects.toThrow()
  expect(createEventInCalendarAsync).not.toHaveBeenCalled()
})
