import { useMemo, useState } from 'react'
import { FlatList, RefreshControl, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Button, IconButton } from '@/components/Button'
import { Close, Search, Sliders } from '@/components/icons'
import { EmptyState, ErrorState, LoadingState, Notice } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { useDebouncedValue } from '@/components/useDebouncedValue'
import { useRefresh } from '@/components/useRefresh'
import { radius, space, TOUCH_TARGET, type, type Colors } from '@/theme/tokens'
import { useTheme, useThemedStyles } from '@/theme/useTheme'
import { compareByDate } from '@/utils/eventDate'

import { EventCard } from './EventCard'
import { countActiveFilters, filterEvents, getFilterOptions, NO_FILTERS } from './filters'
import { FilterSheet } from './FilterSheet'
import { useTags, useTagsByEvent, useUpcomingEvents } from './queries'

const SEARCH_DELAY_MS = 250

export function ExploreScreen() {
  const { colors } = useTheme()
  const styles = useThemedStyles(createStyles)
  const upcoming = useUpcomingEvents()
  const tags = useTags()
  const tagsByEvent = useTagsByEvent()
  const { refreshing, onRefresh } = useRefresh(upcoming.refetch, tags.refetch, tagsByEvent.refetch)

  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(NO_FILTERS)
  const [isFiltering, setIsFiltering] = useState(false)
  const term = useDebouncedValue(search, SEARCH_DELAY_MS)

  const results = useMemo(
    () =>
      filterEvents(upcoming.data ?? [], term, filters, tagsByEvent.data ?? {}).sort(compareByDate),
    [upcoming.data, term, filters, tagsByEvent.data]
  )
  const options = useMemo(
    () => getFilterOptions(upcoming.data ?? [], tags.data ?? [], tagsByEvent.data ?? {}),
    [upcoming.data, tags.data, tagsByEvent.data]
  )
  const activeCount = countActiveFilters(filters)
  const hasCriteria = activeCount > 0 || search !== ''
  const clearAll = () => {
    setSearch('')
    setFilters(NO_FILTERS)
  }

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <View style={styles.toolbar}>
        <Text variant="title">Explorar</Text>
        <View style={styles.searchBox}>
          <Search size={20} color={colors.textMuted} />
          <TextInput
            testID="search-input"
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar por nome ou descrição"
            placeholderTextColor={colors.textMuted}
            accessibilityLabel="Buscar eventos por nome ou descrição"
            returnKeyType="search"
            autoCorrect={false}
            style={styles.input}
          />
          {search !== '' && (
            <IconButton label="Limpar busca" icon={Close} onPress={() => setSearch('')} />
          )}
        </View>
        <View style={styles.filterRow}>
          <Button
            variant="secondary"
            icon={Sliders}
            label={activeCount ? `Filtros (${activeCount})` : 'Filtros'}
            accessibilityLabel={
              activeCount
                ? `Filtros, ${activeCount} ${activeCount === 1 ? 'ativo' : 'ativos'}`
                : 'Filtros'
            }
            onPress={() => setIsFiltering(true)}
            disabled={!upcoming.data}
          />
          {upcoming.data && (
            <Text variant="label" tone="textMuted" accessibilityLiveRegion="polite">
              {results.length === 1 ? '1 evento' : `${results.length} eventos`}
            </Text>
          )}
        </View>
      </View>

      <FlatList
        data={results}
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => <EventCard event={item} tags={tagsByEvent.data?.[item.id]} />}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={5}
        windowSize={7}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.accent]} />
        }
        ListHeaderComponent={
          upcoming.isError && upcoming.data ? (
            <Notice>Não deu para atualizar. Estes dados podem estar desatualizados.</Notice>
          ) : undefined
        }
        ListEmptyComponent={
          upcoming.isPending ? (
            <LoadingState label="Carregando eventos" />
          ) : upcoming.isError && !upcoming.data ? (
            <ErrorState
              title="Os eventos não carregaram"
              error={upcoming.error}
              onRetry={onRefresh}
            />
          ) : hasCriteria ? (
            <EmptyState
              title="Nada com esses critérios"
              message="Tente outra palavra ou remova algum filtro."
            >
              <Button label="Limpar busca e filtros" onPress={clearAll} />
            </EmptyState>
          ) : (
            <EmptyState
              title="Nenhum evento marcado"
              message="Assim que a comunidade publicar um evento, ele aparece aqui."
            />
          )
        }
      />

      {isFiltering && (
        <FilterSheet
          initial={filters}
          options={options}
          tagsUnavailable={!tags.data || !tagsByEvent.data}
          onClose={() => setIsFiltering(false)}
          onApply={(next) => {
            setFilters(next)
            setIsFiltering(false)
          }}
        />
      )}
    </SafeAreaView>
  )
}

const createStyles = (colors: Colors) =>
  ({
    screen: { flex: 1 },
    toolbar: { paddingHorizontal: space.lg, paddingVertical: space.md, gap: space.md },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.sm,
      minHeight: TOUCH_TARGET,
      paddingLeft: space.md,
      borderWidth: 1,
      borderRadius: radius.control,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    input: {
      flex: 1,
      minHeight: TOUCH_TARGET,
      paddingVertical: 0,
      color: colors.text,
      fontFamily: type.body.fontFamily,
      fontSize: type.body.fontSize,
    },
    filterRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: space.sm,
    },
    list: { paddingHorizontal: space.lg, paddingBottom: space.xxl, gap: space.lg },
  }) as const
