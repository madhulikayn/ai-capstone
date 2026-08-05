import test from 'node:test';
import assert from 'node:assert/strict';

import { DEFAULT_SETTINGS } from '../src/settings-defaults.js';
import { validateSettings } from '../src/settings-validation.js';
import { createSettingsController } from '../src/settings-controller.js';
import { createSettingsStorage, STORAGE_KEY } from '../src/settings-storage.js';

const VALID_INPUT = {
  applicationName: 'My App',
  theme: 'dark',
  modelId: 'gpt-4o-mini',
  temperature: 0.8,
  maxOutputTokens: 2048,
  systemPrompt: 'You are helpful.',
  enableNotifications: true,
};

function createMemoryStorage() {
  const store = new Map();

  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, value);
    },
    removeItem(key) {
      store.delete(key);
    },
  };
}

test('accepts a fully valid settings submission', () => {
  const result = validateSettings(VALID_INPUT);

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.values, VALID_INPUT);
});

test('rejects missing required fields', () => {
  const result = validateSettings({
    applicationName: ' ',
    theme: '',
    modelId: '',
    temperature: 0.5,
    maxOutputTokens: 100,
    systemPrompt: '',
    enableNotifications: false,
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.applicationName, /required/i);
  assert.match(result.errors.theme, /required/i);
  assert.match(result.errors.modelId, /required/i);
  assert.equal(result.values, null);
});

test('rejects invalid temperature values', () => {
  const belowZero = validateSettings({ ...VALID_INPUT, temperature: -0.1 });
  const aboveTwo = validateSettings({ ...VALID_INPUT, temperature: 2.1 });
  const notNumber = validateSettings({ ...VALID_INPUT, temperature: 'hot' });

  assert.equal(belowZero.valid, false);
  assert.match(belowZero.errors.temperature, /between 0 and 2/i);

  assert.equal(aboveTwo.valid, false);
  assert.match(aboveTwo.errors.temperature, /between 0 and 2/i);

  assert.equal(notNumber.valid, false);
  assert.match(notNumber.errors.temperature, /number/i);
});

test('rejects invalid max output token values', () => {
  const zero = validateSettings({ ...VALID_INPUT, maxOutputTokens: 0 });
  const decimal = validateSettings({ ...VALID_INPUT, maxOutputTokens: 10.5 });
  const tooLarge = validateSettings({ ...VALID_INPUT, maxOutputTokens: 128001 });
  const negative = validateSettings({ ...VALID_INPUT, maxOutputTokens: -5 });

  assert.equal(zero.valid, false);
  assert.match(zero.errors.maxOutputTokens, /whole number|between 1 and 128000/i);

  assert.equal(decimal.valid, false);
  assert.match(decimal.errors.maxOutputTokens, /whole number/i);

  assert.equal(tooLarge.valid, false);
  assert.match(tooLarge.errors.maxOutputTokens, /between 1 and 128000/i);

  assert.equal(negative.valid, false);
  assert.match(negative.errors.maxOutputTokens, /whole number|between 1 and 128000/i);
});

test('persists settings after a successful save', () => {
  const memory = createMemoryStorage();
  const storage = createSettingsStorage(memory);
  const controller = createSettingsController({
    defaults: DEFAULT_SETTINGS,
    storage,
  });

  const saveResult = controller.save(VALID_INPUT);

  assert.equal(saveResult.ok, true);
  assert.deepEqual(saveResult.values, VALID_INPUT);

  const reloaded = createSettingsController({
    defaults: DEFAULT_SETTINGS,
    storage,
  });

  assert.deepEqual(reloaded.loadInitial(), VALID_INPUT);
  assert.equal(memory.getItem(STORAGE_KEY), JSON.stringify(VALID_INPUT));
});

test('reset restores the last saved settings after unsaved changes', () => {
  const memory = createMemoryStorage();
  const storage = createSettingsStorage(memory);
  const controller = createSettingsController({
    defaults: DEFAULT_SETTINGS,
    storage,
  });

  controller.save(VALID_INPUT);

  const draft = {
    ...VALID_INPUT,
    applicationName: 'Unsaved Draft',
    temperature: 1.9,
  };

  const invalidSave = controller.save({
    ...draft,
    temperature: 5,
  });

  assert.equal(invalidSave.ok, false);

  const resetResult = controller.reset();

  assert.equal(resetResult.ok, true);
  assert.deepEqual(resetResult.values, VALID_INPUT);
  assert.notEqual(resetResult.values.applicationName, 'Unsaved Draft');
});

test('trims whitespace-only application names during validation', () => {
  const result = validateSettings({
    ...VALID_INPUT,
    applicationName: '   ',
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.applicationName, /required/i);
});

test('accepts boundary temperature and token values', () => {
  const minValues = validateSettings({
    ...VALID_INPUT,
    temperature: 0,
    maxOutputTokens: 1,
  });
  const maxValues = validateSettings({
    ...VALID_INPUT,
    temperature: 2,
    maxOutputTokens: 128000,
  });

  assert.equal(minValues.valid, true);
  assert.equal(maxValues.valid, true);
});
