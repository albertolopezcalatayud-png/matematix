import { useState, useEffect, useCallback } from 'react';
import {
  type AccessibilityConfig,
  ACCESSIBILITY_PRESETS,
  TEXT_SIZE_VALUES,
  FONT_FAMILIES,
  CONTRAST_THEMES,
} from '../types/accessibility';

const STORAGE_KEY = 'matematix_accessibility';

function loadConfig(): AccessibilityConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return ACCESSIBILITY_PRESETS[0].config; // Estándar por defecto
}

export function useAccessibility() {
  const [config, setConfig] = useState<AccessibilityConfig>(loadConfig);

  // Aplicar CSS custom properties al root
  useEffect(() => {
    const root = document.documentElement;
    const theme = CONTRAST_THEMES[config.contrast];

    root.style.setProperty('--app-font', FONT_FAMILIES[config.font]);
    root.style.setProperty('--app-text-size', TEXT_SIZE_VALUES[config.textSize]);
    root.style.setProperty('--app-bg', theme.bg);
    root.style.setProperty('--app-text', theme.text);
    root.style.setProperty('--app-card-bg', theme.cardBg);
    root.style.setProperty('--app-border', theme.border);

    if (config.animationsReduced) {
      root.style.setProperty('--app-transition', 'none');
      root.style.setProperty('--app-animation', 'none');
    } else {
      root.style.setProperty('--app-transition', 'all 0.2s ease');
      root.style.setProperty('--app-animation', '');
    }

    // Guardar
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); } catch {}
  }, [config]);

  const applyPreset = useCallback((presetId: string) => {
    const preset = ACCESSIBILITY_PRESETS.find(p => p.id === presetId);
    if (preset) setConfig(preset.config);
  }, []);

  const updateConfig = useCallback((partial: Partial<AccessibilityConfig>) => {
    setConfig(prev => ({ ...prev, ...partial }));
  }, []);

  return { config, applyPreset, updateConfig, presets: ACCESSIBILITY_PRESETS };
}
