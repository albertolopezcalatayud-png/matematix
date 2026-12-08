import { Lightbulb } from 'lucide-react';
import './HintPanel.css';

interface HintPanelProps {
  hints: string[];
  currentIndex: number;  // -1 = ninguna mostrada
}

export function HintPanel({ hints, currentIndex }: HintPanelProps) {
  if (currentIndex < 0) return null;

  const labels = ['Pista general', 'Pista más concreta', 'Casi la respuesta'];

  return (
    <div className="hint-panel">
      {hints.slice(0, currentIndex + 1).map((hint, i) => (
        <div
          key={i}
          className={`hint-item hint-level-${i}`}
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <div className="hint-header">
            <Lightbulb size={16} />
            <span className="hint-label">{labels[i] || `Pista ${i + 1}`}</span>
          </div>
          <p className="hint-text">{hint}</p>
        </div>
      ))}
    </div>
  );
}
