import { useState } from 'react';
import { Settings, Eye, Type, Volume2, Monitor, Zap } from 'lucide-react';
import type { AccessibilityConfig, AccessibilityPreset } from '../../types/accessibility';
import './AccessibilityPanel.css';

interface AccessibilityPanelProps {
  config: AccessibilityConfig;
  presets: AccessibilityPreset[];
  onApplyPreset: (presetId: string) => void;
  onUpdateConfig: (partial: Partial<AccessibilityConfig>) => void;
}

export function AccessibilityPanel({
  config,
  presets,
  onApplyPreset,
  onUpdateConfig,
}: AccessibilityPanelProps) {
  const [showCustom, setShowCustom] = useState(false);

  return (
    <div className="a11y-panel">
      <h2 className="a11y-title"><Settings size={20} /> Accesibilidad</h2>
      <p className="a11y-subtitle">Elige cómo quieres ver la app</p>

      {/* Perfiles predefinidos */}
      <div className="presets-grid">
        {presets.map(preset => (
          <button
            key={preset.id}
            className={`preset-card ${
              preset.id === 'custom' ? (showCustom ? 'selected' : '') :
              JSON.stringify(config) === JSON.stringify(preset.config) ? 'selected' : ''
            }`}
            onClick={() => {
              if (preset.id === 'custom') {
                setShowCustom(true);
              } else {
                setShowCustom(false);
                onApplyPreset(preset.id);
              }
            }}
          >
            <span className="preset-icon">{preset.icon}</span>
            <span className="preset-name">{preset.name}</span>
            <span className="preset-desc">{preset.description}</span>
          </button>
        ))}
      </div>

      {/* Opciones personalizadas */}
      {showCustom && (
        <div className="custom-options">
          {/* Tipografía */}
          <div className="option-group">
            <label><Type size={16} /> Tipografía</label>
            <div className="option-choices">
              {([
                { value: 'inter', label: 'Inter (estándar)', sample: 'Abc 123' },
                { value: 'opendyslexic', label: 'OpenDyslexic', sample: 'Abc 123' },
                { value: 'atkinson', label: 'Atkinson Hyperlegible', sample: 'Abc 123' },
              ] as const).map(opt => (
                <button
                  key={opt.value}
                  className={config.font === opt.value ? 'active' : ''}
                  onClick={() => onUpdateConfig({ font: opt.value })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tamaño de texto */}
          <div className="option-group">
            <label><Type size={16} /> Tamaño del texto</label>
            <div className="option-choices">
              {([
                { value: 'small', label: 'Pequeño' },
                { value: 'medium', label: 'Normal' },
                { value: 'large', label: 'Grande' },
                { value: 'xlarge', label: 'Muy grande' },
              ] as const).map(opt => (
                <button
                  key={opt.value}
                  className={config.textSize === opt.value ? 'active' : ''}
                  onClick={() => onUpdateConfig({ textSize: opt.value })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contraste */}
          <div className="option-group">
            <label><Eye size={16} /> Contraste</label>
            <div className="option-choices">
              {([
                { value: 'standard', label: 'Normal' },
                { value: 'high', label: 'Alto contraste' },
                { value: 'dark', label: 'Fondo oscuro' },
              ] as const).map(opt => (
                <button
                  key={opt.value}
                  className={config.contrast === opt.value ? 'active' : ''}
                  onClick={() => onUpdateConfig({ contrast: opt.value })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Simplificación de enunciados */}
          <div className="option-group">
            <label><Monitor size={16} /> Enunciados</label>
            <div className="option-choices">
              {([
                { value: 'original', label: 'Originales' },
                { value: 'simplified', label: 'Simplificados' },
                { value: 'maxSimplified', label: 'Máx. simplificados' },
              ] as const).map(opt => (
                <button
                  key={opt.value}
                  className={config.languageLevel === opt.value ? 'active' : ''}
                  onClick={() => onUpdateConfig({ languageLevel: opt.value })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lectura en voz alta */}
          <div className="option-group">
            <label><Volume2 size={16} /> Lectura en voz alta</label>
            <div className="option-row">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={config.readAloud}
                  onChange={e => onUpdateConfig({ readAloud: e.target.checked })}
                />
                <span className="toggle-switch" />
                {config.readAloud ? 'Activada' : 'Desactivada'}
              </label>
              {config.readAloud && (
                <div className="speed-select">
                  <span>Velocidad:</span>
                  {([0.75, 1, 1.25, 1.5] as const).map(speed => (
                    <button
                      key={speed}
                      className={config.readAloudSpeed === speed ? 'active' : ''}
                      onClick={() => onUpdateConfig({ readAloudSpeed: speed })}
                    >
                      {speed}×
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Interfaz reducida */}
          <div className="option-group">
            <label><Zap size={16} /> Opciones extra</label>
            <div className="option-row">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={config.reducedInterface}
                  onChange={e => onUpdateConfig({ reducedInterface: e.target.checked })}
                />
                <span className="toggle-switch" />
                Interfaz simplificada (menos opciones en pantalla)
              </label>
            </div>
            <div className="option-row">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={config.animationsReduced}
                  onChange={e => onUpdateConfig({ animationsReduced: e.target.checked })}
                />
                <span className="toggle-switch" />
                Reducir animaciones
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
