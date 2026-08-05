const THEME_OPTIONS = new Set(['light', 'dark', 'system']);

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function validateSettings(input) {
  if (!isPlainObject(input)) {
    return { ok: false, errors: { _form: 'Settings must be a JSON object.' } };
  }

  const errors = {};

  const appName = String(input.appName ?? '').trim();
  if (!appName) {
    errors.appName = 'Application name is required.';
  } else if (appName.length > 80) {
    errors.appName = 'Application name must be 80 characters or fewer.';
  }

  const modelId = String(input.modelId ?? '').trim();
  if (modelId.length > 120) {
    errors.modelId = 'Model ID must be 120 characters or fewer.';
  }

  const temperature = Number(input.temperature);
  if (Number.isNaN(temperature) || temperature < 0 || temperature > 2) {
    errors.temperature = 'Temperature must be a number between 0 and 2.';
  }

  const maxOutputTokens = Number(input.maxOutputTokens);
  if (
    Number.isNaN(maxOutputTokens) ||
    !Number.isInteger(maxOutputTokens) ||
    maxOutputTokens < 1 ||
    maxOutputTokens > 128000
  ) {
    errors.maxOutputTokens = 'Max output tokens must be a whole number from 1 to 128000.';
  }

  const systemPrompt = String(input.systemPrompt ?? '');
  if (systemPrompt.length > 8000) {
    errors.systemPrompt = 'System prompt must be 8000 characters or fewer.';
  }

  const enableStreaming = input.enableStreaming;
  if (typeof enableStreaming !== 'boolean') {
    errors.enableStreaming = 'Streaming must be enabled or disabled.';
  }

  const theme = String(input.theme ?? '').trim();
  if (!THEME_OPTIONS.has(theme)) {
    errors.theme = 'Theme must be light, dark, or system.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      appName,
      modelId,
      temperature,
      maxOutputTokens,
      systemPrompt,
      enableStreaming,
      theme,
    },
  };
}
