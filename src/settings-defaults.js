export const DEFAULT_SETTINGS = {
  appName: 'AI Capstone',
  modelId: '',
  temperature: 0.7,
  maxOutputTokens: 1024,
  systemPrompt: '',
  enableStreaming: true,
  theme: 'system',
};

export function mergeWithDefaults(partial) {
  return {
    ...DEFAULT_SETTINGS,
    ...partial,
  };
}
