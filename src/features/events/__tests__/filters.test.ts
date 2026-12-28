import { eventItem } from '@/test/fixtures'

import { countActiveFilters, filterEvents, getFilterOptions, NO_FILTERS } from '../filters'

const react = eventItem({ id: 'react', date: '2027-03-10' })
const python = eventItem({
  id: 'python',
  name: 'Programação em Python',
  description: null,
  date: '2027-03-20',
  mode: 'Online',
  city: null,
})
const undated = eventItem({ id: 'undated', name: 'Sem data', date: null, city: 'recife ' })
const events = [react, python, undated]
const tags = { python: [{ id: 't1', name: 'Python' }] }

const run = (search: string, filters = {}, reference = '2027-01-01') =>
  filterEvents(events, search, { ...NO_FILTERS, ...filters }, tags, reference).map((e) => e.id)

it('sem critérios devolve tudo', () => expect(run('')).toEqual(['react', 'python', 'undated']))

it('busca sem acento nem caixa em nome e descrição', () => {
  expect(run('PROGRAMACAO')).toEqual(['python'])
  expect(run('  café ')).toEqual(['react', 'undated'])
})

it('combina filtros', () => {
  expect(run('', { mode: 'online', tagId: 't1' })).toEqual(['python'])
  expect(run('', { mode: 'Presencial', tagId: 't1' })).toEqual([])
  expect(run('', { city: 'Recife' })).toEqual(['react', 'undated'])
})

it('o intervalo inclui as duas pontas e exclui eventos sem data', () => {
  expect(run('', { from: '2027-03-10', to: '2027-03-20' })).toEqual(['react', 'python'])
  expect(run('', { from: '2027-03-11' })).toEqual(['python'])
  expect(run('', { to: '2027-03-19' })).toEqual(['react'])
})

it('esconde eventos que já passaram', () => {
  expect(run('', {}, '2027-03-11')).toEqual(['python', 'undated'])
})

it('oferece só opções existentes, sem repetir', () => {
  const allTags = [
    { id: 't1', name: 'Python' },
    { id: 't2', name: 'Sem uso' },
  ]
  expect(getFilterOptions(events, allTags, tags)).toEqual({
    modes: ['Online', 'Presencial'],
    cities: ['Recife'],
    tags: [{ id: 't1', name: 'Python' }],
  })
})

it('conta o intervalo como um filtro', () => {
  expect(countActiveFilters(NO_FILTERS)).toBe(0)
  expect(
    countActiveFilters({ ...NO_FILTERS, city: 'X', from: '2027-01-01', to: '2027-01-02' })
  ).toBe(2)
})
