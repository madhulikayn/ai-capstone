export const STORAGE_KEY = 'ai-capstone-settings';

/**
 * @param {{ getItem: (key: string) => string | null, setItem: (key: string, value: string) => void, removeItem?: (key: string) => void }} storage
 */
export function createSettingsStorage(storage) {
  return {
    load() {
      const raw = storage.getItem(STORAGE_KEY);

      if (!raw) {
        return null;
      }

      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    },

    save(settings) {
      storage.setItem(STORAGE_KEY, JSON.stringify(settings));
    },

    clear() {
      if (typeof storage.removeItem === 'function') {
        storage.removeItem(STORAGE_KEY);
      } else {
        storage.setItem(STORAGE_KEY, '');
      }
    },
  };
}
