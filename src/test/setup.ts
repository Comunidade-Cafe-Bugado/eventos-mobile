import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock'

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage)
jest.mock('expo-calendar/legacy', () => ({ createEventInCalendarAsync: jest.fn() }))
jest.mock('@sentry/react-native', () => ({ init: jest.fn(), captureException: jest.fn() }))
jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: { addEventListener: jest.fn(() => jest.fn()) },
}))
