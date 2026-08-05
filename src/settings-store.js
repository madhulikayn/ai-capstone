import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_SETTINGS, mergeWithDefaults } from './settings-defaults.js';
import { validateSettings } from './settings-validation.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const SETTINGS_PATH = path.join(DATA_DIR, 'settings.json');

export async function readSettings() {
  try {
    const raw = await fs.readFile(SETTINGS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const validated = validateSettings(parsed);
    if (!validated.ok) {
      return mergeWithDefaults(DEFAULT_SETTINGS);
    }
    return mergeWithDefaults(validated.value);
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return mergeWithDefaults(DEFAULT_SETTINGS);
    }
    throw error;
  }
}

export async function writeSettings(input) {
  const validated = validateSettings(input);
  if (!validated.ok) {
    return validated;
  }

  const merged = mergeWithDefaults(validated.value);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(SETTINGS_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  return { ok: true, value: merged };
}
