import { DEFAULT_SETTINGS } from '../../src/settings-defaults.js';
import { createSettingsController } from '../../src/settings-controller.js';
import { createSettingsStorage } from '../../src/settings-storage.js';

const FIELD_NAMES = [
  'applicationName',
  'theme',
  'modelId',
  'temperature',
  'maxOutputTokens',
  'systemPrompt',
  'enableNotifications',
];

const ERROR_ELEMENT_IDS = {
  applicationName: 'application-name-error',
  theme: 'theme-error',
  modelId: 'model-id-error',
  temperature: 'temperature-error',
  maxOutputTokens: 'max-output-tokens-error',
  systemPrompt: 'system-prompt-error',
  enableNotifications: 'enable-notifications-error',
};

const INPUT_ELEMENT_IDS = {
  applicationName: 'application-name',
  theme: 'theme',
  modelId: 'model-id',
  temperature: 'temperature',
  maxOutputTokens: 'max-output-tokens',
  systemPrompt: 'system-prompt',
  enableNotifications: 'enable-notifications',
};

const form = document.getElementById('settings-form');
const statusRegion = document.getElementById('form-status');
const saveButton = document.getElementById('save-settings');
const resetButton = document.getElementById('reset-settings');

const storage = createSettingsStorage(window.localStorage);
const controller = createSettingsController({
  defaults: DEFAULT_SETTINGS,
  storage,
});

function readFormValues() {
  const formData = new FormData(form);

  return {
    applicationName: String(formData.get('applicationName') ?? ''),
    theme: String(formData.get('theme') ?? ''),
    modelId: String(formData.get('modelId') ?? ''),
    temperature: String(formData.get('temperature') ?? ''),
    maxOutputTokens: String(formData.get('maxOutputTokens') ?? ''),
    systemPrompt: String(formData.get('systemPrompt') ?? ''),
    enableNotifications: formData.get('enableNotifications') === 'on',
  };
}

function applyValuesToForm(values) {
  document.getElementById('application-name').value = values.applicationName;
  document.getElementById('theme').value = values.theme;
  document.getElementById('model-id').value = values.modelId;
  document.getElementById('temperature').value = String(values.temperature);
  document.getElementById('max-output-tokens').value = String(values.maxOutputTokens);
  document.getElementById('system-prompt').value = values.systemPrompt;
  document.getElementById('enable-notifications').checked = Boolean(
    values.enableNotifications,
  );
}

function clearFieldErrors() {
  for (const fieldName of FIELD_NAMES) {
    const errorElement = document.getElementById(ERROR_ELEMENT_IDS[fieldName]);
    const inputElement = document.getElementById(INPUT_ELEMENT_IDS[fieldName]);

    errorElement.textContent = '';
    inputElement.removeAttribute('aria-invalid');
    inputElement.removeAttribute('aria-describedby');
  }
}

function showFieldErrors(errors) {
  clearFieldErrors();

  for (const [fieldName, message] of Object.entries(errors)) {
    const errorElement = document.getElementById(ERROR_ELEMENT_IDS[fieldName]);
    const inputElement = document.getElementById(INPUT_ELEMENT_IDS[fieldName]);

    if (!errorElement || !inputElement) {
      continue;
    }

    errorElement.textContent = message;
    inputElement.setAttribute('aria-invalid', 'true');
    inputElement.setAttribute('aria-describedby', ERROR_ELEMENT_IDS[fieldName]);
  }
}

function setStatus(message, type = '') {
  statusRegion.textContent = message;
  statusRegion.className = 'form-status';

  if (type) {
    statusRegion.classList.add(type);
  }
}

function handleSubmit(event) {
  event.preventDefault();
  setStatus('');

  const result = controller.save(readFormValues());

  if (!result.ok) {
    showFieldErrors(result.errors);
    setStatus('Fix the highlighted fields before saving.', 'is-error');
    return;
  }

  clearFieldErrors();
  setStatus('Settings saved successfully.', 'is-success');
}

function handleReset() {
  setStatus('');
  const result = controller.reset();
  applyValuesToForm(result.values);
  clearFieldErrors();
  setStatus('Unsaved changes discarded. Restored last saved settings.', 'is-success');
}

form.addEventListener('submit', handleSubmit);
resetButton.addEventListener('click', handleReset);

applyValuesToForm(controller.loadInitial());
