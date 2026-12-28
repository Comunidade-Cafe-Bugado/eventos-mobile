import DateTimePicker from '@react-native-community/datetimepicker'
import { useState, type ReactNode } from 'react'
import { Modal, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Button, IconButton } from '@/components/Button'
import { Chip } from '@/components/Chip'
import { Close } from '@/components/icons'
import { Notice } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { space, type Colors } from '@/theme/tokens'
import { useTheme, useThemedStyles } from '@/theme/useTheme'
import {
  civilDateToLocalDate,
  formatShortDate,
  localDateToCivilDate,
  today,
} from '@/utils/eventDate'

import { NO_FILTERS, type EventFilters, type getFilterOptions } from './filters'

type Props = {
  initial: EventFilters
  options: ReturnType<typeof getFilterOptions>
  tagsUnavailable: boolean
  onApply: (filters: EventFilters) => void
  onClose: () => void
}

/** Monte só quando aberto: o rascunho nasce dos filtros atuais e some ao fechar. */
export function FilterSheet({ initial, options, tagsUnavailable, onApply, onClose }: Props) {
  const styles = useThemedStyles(createStyles)
  const { isDark } = useTheme()
  const [draft, setDraft] = useState(initial)
  const [picking, setPicking] = useState<'from' | 'to' | null>(null)
  const update = (patch: Partial<EventFilters>) => setDraft((current) => ({ ...current, ...patch }))

  const pickDate = (date: Date) => {
    const civil = localDateToCivilDate(date)
    // Mantém o intervalo coerente: a ponta que ficou para trás acompanha a escolhida.
    if (picking === 'from')
      update({ from: civil, to: draft.to && draft.to < civil ? civil : draft.to })
    if (picking === 'to')
      update({ to: civil, from: draft.from && draft.from > civil ? civil : draft.from })
    setPicking(null)
  }

  return (
    <Modal
      animationType="none"
      onRequestClose={onClose}
      navigationBarTranslucent
      statusBarTranslucent
    >
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <Text variant="heading">Filtrar eventos</Text>
          <IconButton label="Fechar filtros" icon={Close} onPress={onClose} />
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <Group title="Data">
            <Button
              grow
              variant="secondary"
              label={draft.from ? `De ${formatShortDate(draft.from)}` : 'De qualquer data'}
              accessibilityHint="Escolhe a data inicial"
              onPress={() => setPicking('from')}
            />
            <Button
              grow
              variant="secondary"
              label={draft.to ? `Até ${formatShortDate(draft.to)}` : 'Até qualquer data'}
              accessibilityHint="Escolhe a data final"
              onPress={() => setPicking('to')}
            />
          </Group>
          {picking && (
            <DateTimePicker
              mode="date"
              value={civilDateToLocalDate(draft[picking] ?? today())}
              minimumDate={civilDateToLocalDate(today())}
              themeVariant={isDark ? 'dark' : 'light'}
              onValueChange={(_event, date) => pickDate(date)}
              onDismiss={() => setPicking(null)}
            />
          )}
          <ChoiceGroup
            title="Modalidade"
            anyLabel="Todas"
            options={options.modes.map((mode) => ({ id: mode, name: mode }))}
            value={draft.mode}
            onChange={(mode) => update({ mode })}
          />
          <ChoiceGroup
            title="Cidade"
            anyLabel="Todas"
            options={options.cities.map((city) => ({ id: city, name: city }))}
            value={draft.city}
            onChange={(city) => update({ city })}
          />
          {tagsUnavailable ? (
            <Notice>
              As categorias não carregaram. Feche e atualize a lista para tentar de novo.
            </Notice>
          ) : (
            <ChoiceGroup
              title="Categoria"
              anyLabel="Todas"
              options={options.tags}
              value={draft.tagId}
              onChange={(tagId) => update({ tagId })}
            />
          )}
        </ScrollView>
        <View style={styles.footer}>
          <Button
            grow
            variant="secondary"
            label="Limpar"
            accessibilityLabel="Limpar filtros"
            onPress={() => setDraft(NO_FILTERS)}
          />
          <Button grow label="Ver eventos" onPress={() => onApply(draft)} />
        </View>
      </SafeAreaView>
    </Modal>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const styles = useThemedStyles(createStyles)
  return (
    <View style={styles.group}>
      <Text variant="cardTitle" accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.options}>{children}</View>
    </View>
  )
}

type ChoiceProps = {
  title: string
  anyLabel: string
  options: { id: string; name: string }[]
  value: string | null
  onChange: (value: string | null) => void
}

function ChoiceGroup({ title, anyLabel, options, value, onChange }: ChoiceProps) {
  if (options.length === 0) return null
  return (
    <Group title={title}>
      <Chip label={anyLabel} selected={value === null} onPress={() => onChange(null)} />
      {options.map((option) => (
        <Chip
          key={option.id}
          label={option.name}
          selected={value === option.id}
          onPress={() => onChange(option.id)}
        />
      ))}
    </Group>
  )
}

const createStyles = (colors: Colors) =>
  ({
    screen: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingLeft: space.lg,
      paddingRight: space.xs,
      paddingVertical: space.sm,
    },
    content: { padding: space.lg, gap: space.xl },
    group: { gap: space.sm },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
    footer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: space.sm,
      padding: space.lg,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  }) as const
