import { useState } from 'react';
import './NumberLine.css';

interface NumberLineProps {
  min: number;
  max: number;
  markers?: number[];        // Números a marcar
  highlightValue?: number;   // Valor resaltado (p.ej. la respuesta)
  interactive?: boolean;     // ¿El alumno puede colocar un marcador?
  onPlaceMarker?: (value: number) => void;
}

export function NumberLine({
  min,
  max,
  markers = [],
  highlightValue,
  interactive = false,
  onPlaceMarker,
}: NumberLineProps) {
  const [userMarker, setUserMarker] = useState<number | null>(null);

  const range = max - min;
  const getPosition = (value: number) => ((value - min) / range) * 100;

  // Generar marcas de escala
  const ticks: number[] = [];
  const step = range <= 10 ? 1 : range <= 50 ? 5 : range <= 100 ? 10 : Math.ceil(range / 10);
  for (let v = min; v <= max; v += step) {
    ticks.push(v);
  }
  if (!ticks.includes(max)) ticks.push(max);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const value = Math.round(min + x * range);
    setUserMarker(value);
    onPlaceMarker?.(value);
  };

  return (
    <div className="number-line-container">
      <div
        className={`number-line ${interactive ? 'interactive' : ''}`}
        onClick={handleClick}
      >
        <div className="line-track" />

        {/* Marcas de escala */}
        {ticks.map(v => (
          <div
            key={`tick-${v}`}
            className="tick"
            style={{ left: `${getPosition(v)}%` }}
          >
            <div className="tick-mark" />
            <span className="tick-label">{v}</span>
          </div>
        ))}

        {/* Marcadores fijos */}
        {markers.map(v => (
          <div
            key={`marker-${v}`}
            className="marker fixed-marker"
            style={{ left: `${getPosition(v)}%` }}
          >
            <div className="marker-dot" />
            <span className="marker-label">{v}</span>
          </div>
        ))}

        {/* Valor resaltado */}
        {highlightValue !== undefined && (
          <div
            className="marker highlight-marker"
            style={{ left: `${getPosition(highlightValue)}%` }}
          >
            <div className="marker-dot highlight" />
            <span className="marker-label highlight">{highlightValue}</span>
          </div>
        )}

        {/* Marcador del usuario */}
        {userMarker !== null && (
          <div
            className="marker user-marker"
            style={{ left: `${getPosition(userMarker)}%` }}
          >
            <div className="marker-dot user" />
            <span className="marker-label user">{userMarker}</span>
          </div>
        )}
      </div>

      {interactive && (
        <p className="number-line-instruction">
          Toca la recta para colocar el número
        </p>
      )}
    </div>
  );
}
