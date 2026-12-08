import { Lightbulb, BookOpen, HelpCircle } from 'lucide-react';
import type { SupportConfig, Exercise } from '../../types/exercise';
import './SupportBar.css';

interface SupportBarProps {
  config: SupportConfig;
  exercise: Exercise;
  currentHintIndex: number;
  onShowHint: () => string | null;
  onToggleSolvedExample: () => void;
  onToggleVocabulary: () => void;
  onToggleOperation: () => void;
  showSolvedExample: boolean;
  showVocabulary: boolean;
  showOperation: boolean;
}

export function SupportBar({
  config,
  exercise,
  currentHintIndex,
  onShowHint,
  onToggleSolvedExample,
  onToggleVocabulary,
  onToggleOperation,
  showSolvedExample,
  showVocabulary,
  showOperation,
}: SupportBarProps) {
  const hintsRemaining = exercise.hints
    ? exercise.hints.length - (currentHintIndex + 1)
    : 0;

  return (
    <div className="support-bar">
      {/* Botón de pistas progresivas */}
      {config.progressiveHints && exercise.hints && exercise.hints.length > 0 && (
        <button
          className={`support-btn hint-btn ${currentHintIndex >= 0 ? 'used' : ''}`}
          onClick={onShowHint}
          disabled={hintsRemaining === 0}
          title={hintsRemaining > 0 ? `Pista (${hintsRemaining} restantes)` : 'Sin más pistas'}
        >
          <Lightbulb size={20} />
          <span>Pista</span>
          {hintsRemaining > 0 && (
            <span className="badge">{hintsRemaining}</span>
          )}
        </button>
      )}

      {/* Botón de ejemplo resuelto */}
      {config.solvedExample && exercise.solvedExampleId && (
        <button
          className={`support-btn example-btn ${showSolvedExample ? 'active' : ''}`}
          onClick={onToggleSolvedExample}
          title="Ver un ejercicio similar resuelto paso a paso"
        >
          <BookOpen size={20} />
          <span>Ejemplo</span>
        </button>
      )}

      {/* Botón ¿Qué me pide? */}
      {config.operationIdentifier && exercise.operation && (
        <button
          className={`support-btn operation-btn ${showOperation ? 'active' : ''}`}
          onClick={onToggleOperation}
          title="¿Qué operación me pide este problema?"
        >
          <HelpCircle size={20} />
          <span>¿Qué me pide?</span>
        </button>
      )}

      {/* Botón de vocabulario */}
      {config.vocabularyHelp && exercise.vocabularyTerms && exercise.vocabularyTerms.length > 0 && (
        <button
          className={`support-btn vocab-btn ${showVocabulary ? 'active' : ''}`}
          onClick={onToggleVocabulary}
          title="Vocabulario clave del enunciado"
        >
          <span className="icon-text">Aa</span>
          <span>Vocabulario</span>
        </button>
      )}
    </div>
  );
}
