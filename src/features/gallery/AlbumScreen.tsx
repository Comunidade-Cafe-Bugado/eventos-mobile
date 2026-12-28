import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { FlatList, Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Button } from '@/components/Button'
import { ChevronLeft, ChevronRight, Close } from '@/components/icons'
import { RemoteImage } from '@/components/RemoteImage'
import { EmptyState, ErrorState, LoadingState } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { radius, space } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'
import type { GalleryAlbum } from '@/types/event'

import { useAlbums } from './queries'

const COLUMNS = 2

const photoLabel = (album: GalleryAlbum, index: number) => {
  const photo = album.photos[index]
  const position = `Foto ${index + 1} de ${album.photos.length}`
  return photo?.caption ? `${position}: ${photo.caption}` : `${position} de ${album.title}`
}

export function AlbumScreen() {
  const router = useRouter()
  const { width } = useWindowDimensions()
  const { id } = useLocalSearchParams<{ id: string }>()
  const albums = useAlbums()
  const album = albums.data?.find((item) => item.id === id)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!album) {
    if (albums.isPending) return <LoadingState label="Carregando álbum" />
    if (albums.isError) {
      return (
        <ErrorState
          title="O álbum não carregou"
          error={albums.error}
          onRetry={() => void albums.refetch()}
        />
      )
    }
    return (
      <EmptyState title="Álbum não encontrado" message="Ele pode ter sido removido da galeria.">
        <Button label="Ver galeria" onPress={() => router.replace('/galeria')} />
      </EmptyState>
    )
  }

  const size = (width - space.lg * 2 - space.sm * (COLUMNS - 1)) / COLUMNS
  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <Stack.Screen options={{ title: album.title }} />
      <FlatList
        data={album.photos}
        numColumns={COLUMNS}
        keyExtractor={(photo) => photo.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="imagebutton"
            accessibilityLabel={photoLabel(album, index)}
            accessibilityHint="Abre a foto em tela cheia"
            onPress={() => setOpenIndex(index)}
          >
            <RemoteImage url={item.url} style={[styles.thumb, { width: size, height: size }]} />
          </Pressable>
        )}
      />
      {openIndex !== null && (
        <PhotoViewer
          album={album}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </SafeAreaView>
  )
}

type ViewerProps = {
  album: GalleryAlbum
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

function PhotoViewer({ album, index, onChange, onClose }: ViewerProps) {
  const { colors } = useTheme()
  const photo = album.photos[index]
  if (!photo) return null
  return (
    <Modal
      animationType="none"
      onRequestClose={onClose}
      navigationBarTranslucent
      statusBarTranslucent
    >
      <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
        <View style={styles.viewerBar}>
          <Text variant="label" accessibilityLiveRegion="polite">
            {index + 1} de {album.photos.length}
          </Text>
          <Button variant="secondary" icon={Close} label="Fechar" onPress={onClose} />
        </View>
        <RemoteImage
          url={photo.url}
          label={photoLabel(album, index)}
          contentFit="contain"
          style={[styles.photo, { backgroundColor: colors.background }]}
        />
        {(photo.caption || photo.author) && (
          <View style={styles.viewerCaption}>
            {photo.caption && <Text>{photo.caption}</Text>}
            {photo.author && (
              <Text variant="label" tone="textMuted">
                Enviada por {photo.author}
              </Text>
            )}
          </View>
        )}
        <View style={styles.viewerBar}>
          {index > 0 ? (
            <Button
              variant="secondary"
              icon={ChevronLeft}
              label="Anterior"
              onPress={() => onChange(index - 1)}
            />
          ) : (
            <View />
          )}
          {index < album.photos.length - 1 && (
            <Button
              variant="secondary"
              icon={ChevronRight}
              label="Próxima"
              onPress={() => onChange(index + 1)}
            />
          )}
        </View>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  grid: { padding: space.lg, gap: space.sm },
  row: { gap: space.sm },
  thumb: { borderRadius: radius.control },
  viewerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: space.lg,
  },
  photo: { flex: 1 },
  viewerCaption: { paddingHorizontal: space.lg, paddingTop: space.md },
})
