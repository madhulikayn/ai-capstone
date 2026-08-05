import { validateSettings } from './settings-validation.js';

/**
 * @param {{
 *   defaults: Record<string, unknown>,
 *   storage: { load: () => Record<string, unknown> | null, save: (settings: Record<string, unknown>) => void },
 * }} options
 */
export function createSettingsController({ defaults, storage }) {
  let lastSaved = normalizeLoadedSettings(storage.load(), defaults);

  function getLastSaved() {
    return { ...lastSaved };
  }

  function getCurrentDraft(draft) {
    return { ...draft };
  }

  function save(input) {
    const result = validateSettings(input);

    if (!result.valid || !result.values) {
      return {
        ok: false,
        errors: result.errors,
      };
    }

    storage.save(result.values);
    lastSaved = { ...result.values };

    return {
      ok: true,
      values: { ...result.values },
    };
  }

  function reset() {
    return {
      ok: true,
      values: { ...lastSaved },
    };
  }

  function loadInitial() {
    return { ...lastSaved };
  }

  return {
    getLastSaved,
    getCurrentDraft,
    save,
    reset,
    loadInitial,
  };
}

function normalizeLoadedSettings(loaded, defaults) {
  if (!loaded || typeof loaded !== 'object') {
    return { ...defaults };
  }

  const result = validateSettings({ ...defaults, ...loaded });

  if (result.valid && result.values) {
    return { ...result.values };
  }

  return { ...defaults };
}
