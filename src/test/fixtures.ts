import type { EventItem } from '@/types/event'

/** FIXTURES LOCAIS: dados fictícios no formato observado na API em 28/12/2026. */
export const eventDto = (overrides: Record<string, unknown> = {}) => ({
  id: 'id-1',
  slug: 'encontro-de-react',
  nome: 'Encontro de React',
  descricao: 'Palestras sobre **React** e café.',
  data_evento: '10/03/2099',
  horario: '19:00',
  dia_semana: 'Terça',
  periodo: 'Noturno',
  modalidade: 'Presencial',
  endereco: 'Rua das Flores, 10',
  cidade: 'Recife',
  estado: 'PE',
  link: 'https://example.com/inscricao',
  imagem: 'https://example.com/capa.png',
  created_at: '2026-12-22T11:59:12.409Z',
  updated_at: '2026-12-22T12:23:48.686Z',
  ...overrides,
})

export const eventItem = (overrides: Partial<EventItem> = {}): EventItem => ({
  id: 'id-1',
  slug: 'encontro-de-react',
  name: 'Encontro de React',
  description: 'Palestras sobre **React** e café.',
  date: '2099-03-10',
  rawDate: '10/03/2099',
  time: '19:00',
  mode: 'Presencial',
  address: 'Rua das Flores, 10',
  city: 'Recife',
  state: 'PE',
  link: 'https://example.com/inscricao',
  imageUrl: 'https://example.com/capa.png',
  ...overrides,
})
