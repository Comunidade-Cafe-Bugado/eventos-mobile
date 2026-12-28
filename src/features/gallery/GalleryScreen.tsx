import { useRouter } from 'expo-router'
import { FlatList, Pressable, RefreshControl, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { RemoteImage } from '@/components/RemoteImage'
import { EmptyState, ErrorState, LoadingState } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { useRefresh } from '@/components/useRefresh'
import { radius, space, type Colors } from '@/theme/tokens'
import { useTheme, useThemedStyles } from '@/theme/useTheme'

import { useAlbums } from './queries'

const photoCount = (count: number) => (count === 1 ? '1 foto' : `${count} fotos`)

export function GalleryScreen() {
  const router = useRouter()
  const { colors } = useTheme()
  const styles = useThemedStyles(createStyles)
  const albums = useAlbums()
  const { refreshing, onRefresh } = useRefresh(albums.refetch)

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <FlatList
        data={albums.data ?? []}
        keyExtractor={(album) => album.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.accent]} />
        }
        renderItem={({ item }) => {
          const details = [item.date, photoCount(item.photos.length)].filter(Boolean).join(', ')
          return (
            <Pressable
              testID={`album-${item.id}`}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}. ${details}`}
              accessibilityHint="Abre as fotos do álbum"
              onPress={() => router.push({ pathname: '/galeria/[id]', params: { id: item.id } })}
              style={({ pressed }) => [styles.album, pressed && styles.pressed]}
            >
              <RemoteImage url={item.photos[0]?.url ?? null} style={styles.cover} />
              <View style={styles.caption}>
                <Text variant="cardTitle">{item.title}</Text>
                <Text variant="label" tone="textMuted">
                  {details}
                </Text>
              </View>
            </Pressable>
          )
        }}
        ListEmptyComponent={
          albums.isPending ? (
            <LoadingState label="Carregando álbuns" />
          ) : albums.isError ? (
            <ErrorState
              title="A galeria não carregou"
              error={albums.error}
              onRetry={() => void albums.refetch()}
            />
          ) : (
            <EmptyState
              title="Nenhum álbum publicado"
              message="As fotos dos encontros da comunidade aparecem aqui."
            />
          )
        }
      />
    </SafeAreaView>
  )
}

const createStyles = (colors: Colors) =>
  ({
    screen: { flex: 1 },
    list: { padding: space.lg, gap: space.lg },
    album: {
      borderRadius: radius.card,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      overflow: 'hidden',
    },
    pressed: { opacity: 0.8 },
    cover: { height: 180 },
    caption: { padding: space.md, gap: space.xs },
  }) as const
