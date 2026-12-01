import {AvailabilitySlot, Booking, UserProfile} from '../types';

const KEYS = {
  BOOKINGS: 'ustadhi_bookings_v1',
  FAVORITES: 'ustadhi_favorites_v1',
  PROFILE: 'ustadhi_profile_v1',
  TUTOR_MODE: 'ustadhi_tutor_mode_v1',
  CUSTOM_SLOTS: 'ustadhi_custom_slots_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'أبو سيف البغدادي',
  city: 'بغداد',
  phone: '07701234567',
  roleLabel: 'ولي أمر وطالب',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors in demo mode
  }
}

export const loadBookings = (): Booking[] =>
  safeRead<Booking[]>(KEYS.BOOKINGS, []);

export const saveBookings = (bookings: Booking[]): void =>
  safeWrite(KEYS.BOOKINGS, bookings);

export const loadFavorites = (): string[] =>
  safeRead<string[]>(KEYS.FAVORITES, []);

export const saveFavorites = (favorites: string[]): void =>
  safeWrite(KEYS.FAVORITES, favorites);

export const loadProfile = (): UserProfile =>
  safeRead<UserProfile>(KEYS.PROFILE, DEFAULT_PROFILE);

export const saveProfile = (profile: UserProfile): void =>
  safeWrite(KEYS.PROFILE, profile);

export const loadTutorMode = (): boolean =>
  safeRead<boolean>(KEYS.TUTOR_MODE, false);

export const saveTutorMode = (enabled: boolean): void =>
  safeWrite(KEYS.TUTOR_MODE, enabled);

export const loadCustomSlots = (): Record<string, AvailabilitySlot[]> =>
  safeRead<Record<string, AvailabilitySlot[]>>(KEYS.CUSTOM_SLOTS, {});

export const saveCustomSlots = (
  slots: Record<string, AvailabilitySlot[]>
): void => safeWrite(KEYS.CUSTOM_SLOTS, slots);

export const resetAllDemoData = (): void => {
  try {
    Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignore
  }
};
