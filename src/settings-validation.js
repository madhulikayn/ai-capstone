const VALID_THEMES = new Set(['light', 'dark']);
const MIN_APPLICATION_NAME_LENGTH = 2;
const MIN_TEMPERATURE = 0;
const MAX_TEMPERATURE = 2;
const MIN_MAX_OUTPUT_TOKENS = 1;
const MAX_MAX_OUTPUT_TOKENS = 128000;

function isBlank(value) {
  return typeof value !== 'string' || value.trim().length === 0;
}

function parseNumber(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : NaN;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : NaN;
  }

  return NaN;
}

function isWholeNumber(value) {
  return Number.isInteger(value);
}

/**
 * Validates raw settings input and returns sanitized values when valid.
 * @param {Record<string, unknown>} input
 * @returns {{ valid: boolean, errors: Record<string, string>, values: Record<string, unknown> | null }}
 */
export function validateSettings(input) {
  const errors = {};
  const values = {};

  const applicationName =
    typeof input.applicationName === 'string'
      ? input.applicationName.trim()
      : '';

  if (isBlank(applicationName)) {
    errors.applicationName = 'Application name is required.';
  } else if (applicationName.length < MIN_APPLICATION_NAME_LENGTH) {
    errors.applicationName = 'Application name must be at least 2 characters.';
  } else {
    values.applicationName = applicationName;
  }

  const theme =
    typeof input.theme === 'string' ? input.theme.trim().toLowerCase() : '';

  if (isBlank(theme)) {
    errors.theme = 'Theme is required.';
  } else if (!VALID_THEMES.has(theme)) {
    errors.theme = 'Theme must be either "light" or "dark".';
  } else {
    values.theme = theme;
  }

  const modelId =
    typeof input.modelId === 'string' ? input.modelId.trim() : '';

  if (isBlank(modelId)) {
    errors.modelId = 'Model ID is required.';
  } else {
    values.modelId = modelId;
  }

  const temperature = parseNumber(input.temperature);

  if (Number.isNaN(temperature)) {
    errors.temperature = 'Temperature must be a number between 0 and 2.';
  } else if (temperature < MIN_TEMPERATURE || temperature > MAX_TEMPERATURE) {
    errors.temperature = 'Temperature must be between 0 and 2, inclusive.';
  } else {
    values.temperature = temperature;
  }

  const maxOutputTokens = parseNumber(input.maxOutputTokens);

  if (Number.isNaN(maxOutputTokens)) {
    errors.maxOutputTokens =
      'Max output tokens must be a whole number between 1 and 128000.';
  } else if (!isWholeNumber(maxOutputTokens)) {
    errors.maxOutputTokens = 'Max output tokens must be a whole number.';
  } else if (
    maxOutputTokens < MIN_MAX_OUTPUT_TOKENS ||
    maxOutputTokens > MAX_MAX_OUTPUT_TOKENS
  ) {
    errors.maxOutputTokens =
      'Max output tokens must be between 1 and 128000, inclusive.';
  } else {
    values.maxOutputTokens = maxOutputTokens;
  }

  if (typeof input.systemPrompt === 'string') {
    values.systemPrompt = input.systemPrompt;
  } else if (input.systemPrompt == null || input.systemPrompt === '') {
    values.systemPrompt = '';
  } else {
    errors.systemPrompt = 'System prompt must be text.';
  }

  if (typeof input.enableNotifications === 'boolean') {
    values.enableNotifications = input.enableNotifications;
  } else if (
    input.enableNotifications === 'true' ||
    input.enableNotifications === 'on' ||
    input.enableNotifications === 1 ||
    input.enableNotifications === '1'
  ) {
    values.enableNotifications = true;
  } else if (
    input.enableNotifications === 'false' ||
    input.enableNotifications === 'off' ||
    input.enableNotifications === 0 ||
    input.enableNotifications === '0' ||
    input.enableNotifications == null ||
    input.enableNotifications === false
  ) {
    values.enableNotifications = false;
  } else {
    errors.enableNotifications = 'Enable notifications must be true or false.';
  }

  const valid = Object.keys(errors).length === 0;

  return {
    valid,
    errors,
    values: valid ? values : null,
  };
}
