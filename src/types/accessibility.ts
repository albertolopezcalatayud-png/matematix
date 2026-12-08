// === ACCESIBILIDAD ===

export type FontOption = 'inter' | 'opendyslexic' | 'atkinson';
export type ContrastMode = 'standard' | 'high' | 'dark';
export type TextSize = 'small' | 'medium' | 'large' | 'xlarge';
export type LanguageLevel = 'original' | 'simplified' | 'maxSimplified';
export type ReadAloudSpeed = 0.75 | 1 | 1.25 | 1.5;

export interface AccessibilityConfig {
  font: FontOption;
  contrast: ContrastMode;
  textSize: TextSize;
  languageLevel: LanguageLevel;
  readAloud: boolean;
  readAloudSpeed: ReadAloudSpeed;
  reducedInterface: boolean;        // Solo ejercicio + 3 botones, sin menús
  animationsReduced: boolean;
}

// Perfiles predefinidos (el alumno elige uno y luego personaliza)
export interface AccessibilityPreset {
  id: string;
  name: string;
  description: string;
  icon: string;
  config: AccessibilityConfig;
}

export const ACCESSIBILITY_PRESETS: AccessibilityPreset[] = [
  {
    id: 'standard',
    name: 'Estándar',
    description: 'Configuración por defecto. Tipografía clara, colores suaves.',
    icon: '📱',
    config: {
      font: 'inter',
      contrast: 'standard',
      textSize: 'medium',
      languageLevel: 'original',
      readAloud: false,
      readAloudSpeed: 1,
      reducedInterface: false,
      animationsReduced: false,
    },
  },
  {
    id: 'reading_support',
    name: 'Apoyo lector',
    description: 'Tipografía para dislexia, texto más grande, enunciados simplificados.',
    icon: '📖',
    config: {
      font: 'opendyslexic',
      contrast: 'standard',
      textSize: 'large',
      languageLevel: 'simplified',
      readAloud: true,
      readAloudSpeed: 0.75,
      reducedInterface: false,
      animationsReduced: false,
    },
  },
  {
    id: 'full_support',
    name: 'Apoyo integral',
    description: 'Máxima accesibilidad: texto grande, simplificación máxima, interfaz reducida.',
    icon: '🛡️',
    config: {
      font: 'atkinson',
      contrast: 'high',
      textSize: 'xlarge',
      languageLevel: 'maxSimplified',
      readAloud: true,
      readAloudSpeed: 0.75,
      reducedInterface: true,
      animationsReduced: true,
    },
  },
  {
    id: 'custom',
    name: 'Personalizado',
    description: 'Configura cada opción a tu gusto.',
    icon: '⚙️',
    config: {
      font: 'inter',
      contrast: 'standard',
      textSize: 'medium',
      languageLevel: 'original',
      readAloud: false,
      readAloudSpeed: 1,
      reducedInterface: false,
      animationsReduced: false,
    },
  },
];

// Ejemplo de simplificación lingüística en 3 niveles:
// Original:  "Un tren sale de Madrid a las 8:15 h y recorre 450 km a una velocidad
//             media de 90 km/h. ¿A qué hora llega a su destino?"
// Simplified: "Un tren sale a las 8:15. Va a 90 km/h. Recorre 450 km. ¿A qué hora llega?"
// MaxSimplified: "Tren: sale 8:15, velocidad 90 km/h, distancia 450 km. ¿Hora de llegada?"

export const TEXT_SIZE_VALUES: Record<TextSize, string> = {
  small: '14px',
  medium: '16px',
  large: '18px',
  xlarge: '22px',
};

export const FONT_FAMILIES: Record<FontOption, string> = {
  inter: "'Inter', -apple-system, sans-serif",
  opendyslexic: "'OpenDyslexic', sans-serif",
  atkinson: "'Atkinson Hyperlegible', sans-serif",
};

export const CONTRAST_THEMES: Record<ContrastMode, { bg: string; text: string; cardBg: string; border: string }> = {
  standard: { bg: '#FAFBFC', text: '#2D3436', cardBg: '#FFFFFF', border: '#E0E0E0' },
  high: { bg: '#FFFFFF', text: '#000000', cardBg: '#FFFFFF', border: '#000000' },
  dark: { bg: '#1A1A2E', text: '#E0E0E0', cardBg: '#25253E', border: '#3A3A5E' },
};
