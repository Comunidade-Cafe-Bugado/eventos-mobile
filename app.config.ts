import type { ExpoConfig } from 'expo/config'

// Identificador registrado na Google Play. Não troque.
const ANDROID_PACKAGE = process.env.ANDROID_PACKAGE || 'br.com.cafebugado.eventos'

// O CI informa os dois na release. Fora dele, valem os padrões de desenvolvimento.
const VERSION = process.env.APP_VERSION || '0.1.0'
const VERSION_CODE = Number(process.env.APP_VERSION_CODE || 1)

const config: ExpoConfig = {
  name: 'Eventos Café Bugado',
  slug: 'eventos-mobile',
  owner: 'cafebugado',
  version: VERSION,
  scheme: 'eventoscafebugado',
  orientation: 'default',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  platforms: ['android', 'ios'],
  android: {
    package: ANDROID_PACKAGE,
    versionCode: VERSION_CODE,
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#F6ECFD',
    },
    // Favoritos e preferências ficam só no aparelho, como a tela Sobre informa.
    allowBackup: false,
    // Permissões que o modelo nativo ou bibliotecas declaram e o app não usa.
    blockedPermissions: [
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.READ_CALENDAR',
      'android.permission.WRITE_CALENDAR',
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.VIBRATE',
    ],
  },
  ios: { bundleIdentifier: ANDROID_PACKAGE },
  plugins: [
    'expo-router',
    'expo-font',
    'expo-image',
    '@react-native-community/datetimepicker',
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',
        imageWidth: 180,
        backgroundColor: '#F6ECFD',
        dark: { image: './assets/splash-icon.png', backgroundColor: '#1E002F' },
      },
    ],
  ],
  extra: { eas: { projectId: 'b8f91fa4-bdc6-43a0-a58e-d598d6dd80df' } },
  experiments: { typedRoutes: true },
}

export default config
