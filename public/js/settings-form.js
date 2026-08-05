const form = document.getElementById('settings-form');
const statusEl = document.getElementById('form-status');
const resetButton = document.getElementById('reset-button');
const saveButton = document.getElementById('save-button');

const FIELD_NAMES = [
  'appName',
  'modelId',
  'temperature',
  'maxOutputTokens',
  'systemPrompt',
  'enableStreaming',
  'theme',
];

let savedSettings = null;

function setStatus(message, type = '') {
  statusEl.textContent = message;
  statusEl.className = 'form-status';
  if (type) {
    statusEl.classList.add(`is-${type}`);
  }
}

function clearFieldErrors() {
  for (const name of FIELD_NAMES) {
    const errorEl = document.getElementById(`${name}-error`);
    const input = form.elements[name];
    if (errorEl) {
      errorEl.textContent = '';
    }
    if (input && input.classList) {
      input.classList.remove('invalid');
    }
  }
}

function showFieldErrors(errors) {
  for (const [name, message] of Object.entries(errors)) {
    if (name === '_form') {
      setStatus(message, 'error');
      continue;
    }
    const errorEl = document.getElementById(`${name}-error`);
    const input = form.elements[name];
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (input && input.classList) {
      input.classList.add('invalid');
    }
  }
}

function applySettingsToForm(settings) {
  form.appName.value = settings.appName ?? '';
  form.modelId.value = settings.modelId ?? '';
  form.temperature.value = settings.temperature ?? 0.7;
  form.maxOutputTokens.value = settings.maxOutputTokens ?? 1024;
  form.systemPrompt.value = settings.systemPrompt ?? '';
  form.enableStreaming.checked = Boolean(settings.enableStreaming);
  form.theme.value = settings.theme ?? 'system';
}

function readFormValues() {
  return {
    appName: form.appName.value.trim(),
    modelId: form.modelId.value.trim(),
    temperature: Number(form.temperature.value),
    maxOutputTokens: Number(form.maxOutputTokens.value),
    systemPrompt: form.systemPrompt.value,
    enableStreaming: form.enableStreaming.checked,
    theme: form.theme.value,
  };
}

async function loadSettings() {
  setStatus('Loading settings…', 'loading');
  saveButton.disabled = true;
  resetButton.disabled = true;

  try {
    const response = await fetch('/api/settings');
    if (!response.ok) {
      throw new Error('Could not load settings.');
    }
    const data = await response.json();
    savedSettings = data.settings;
    applySettingsToForm(savedSettings);
    setStatus('');
  } catch (error) {
    setStatus(error.message || 'Failed to load settings.', 'error');
  } finally {
    saveButton.disabled = false;
    resetButton.disabled = false;
  }
}

async function saveSettings(event) {
  event.preventDefault();
  clearFieldErrors();

  const payload = readFormValues();
  setStatus('Saving…', 'loading');
  saveButton.disabled = true;

  try {
    const response = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      if (data.errors) {
        showFieldErrors(data.errors);
      }
      setStatus(data.error || 'Could not save settings.', 'error');
      return;
    }

    savedSettings = data.settings;
    applySettingsToForm(savedSettings);
    setStatus('Settings saved.', 'success');
  } catch {
    setStatus('Network error while saving.', 'error');
  } finally {
    saveButton.disabled = false;
  }
}

function resetForm() {
  if (!savedSettings) {
    return;
  }
  clearFieldErrors();
  applySettingsToForm(savedSettings);
  setStatus('Reverted unsaved changes.', 'success');
}

form.addEventListener('submit', saveSettings);
resetButton.addEventListener('click', resetForm);

loadSettings();
