import React, { useState } from 'react';
import type { Exercise, ProcessProfile } from '../../types/exercise';
import { useSupports } from '../../hooks/useSupports';
import { SupportBar } from '../supports/SupportBar';
import { HintPanel } from '../supports/HintPanel';
import { MicroSteps } from '../supports/MicroSteps';
import { NumberLine } from '../supports/NumberLine';
import { Base10Blocks } from '../supports/Base10Blocks';
import './ExerciseView.css';

interface ExerciseViewProps {
  exercise: Exercise;
  profile: ProcessProfile;
  onComplete: (correct: boolean, record: any) => void;
}

export function ExerciseView({ exercise, profile, onComplete }: ExerciseViewProps) {
  const supports = useSupports(profile, exercise);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [startTime] = useState(Date.now());
  const [attempts, setAttempts] = useState(0);

  const isCorrect = selectedAnswer === exercise.correctAnswer;

  const handleSubmit = () => {
    setAttempts(prev => prev + 1);
    setSubmitted(true);

    if (selectedAnswer === exercise.correctAnswer) {
      const record = supports.recordUsage(
        exercise.id,
        true,
        Date.now() - startTime,
        attempts + 1
      );
      setTimeout(() => onComplete(true, record), 1500);
    }
  };

  const handleRetry = () => {
    setSelectedAnswer(null);
    setSubmitted(false);
  };

  // Decidir qué enunciado mostrar
  const displayStatement = supports.config.simplifiedLanguage && exercise.statementSimplified
    ? exercise.statementSimplified
    : exercise.statement;

  return (
    <div className="exercise-view">
      {/* Encabezado con área y dificultad */}
      <div className="exercise-meta">
        <span className={`difficulty-badge ${exercise.difficulty}`}>
          {exercise.difficulty === 'basico' ? 'Básico' :
           exercise.difficulty === 'intermedio' ? 'Intermedio' : 'Avanzado'}
        </span>
        <span className="area-badge">{exercise.area}</span>
      </div>

      {/* Enunciado */}
      <div className="statement-container">
        <p className="statement">
          {supports.config.highlightedKeywords && exercise.keywords
            ? highlightKeywords(displayStatement, exercise.keywords)
            : displayStatement}
        </p>

        {/* Enunciado original si se muestra el simplificado */}
        {supports.config.simplifiedLanguage && exercise.statementSimplified && (
          <details className="original-statement">
            <summary>Ver enunciado original</summary>
            <p>{exercise.statement}</p>
          </details>
        )}
      </div>

      {/* Datos siempre visibles (apoyo de memoria de trabajo) */}
      {supports.config.dataAlwaysVisible && exercise.data && (
        <div className="data-panel">
          <span className="data-title">📋 Datos del problema:</span>
          <ul>
            {exercise.data.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        </div>
      )}

      {/* Representaciones visuales */}
      {supports.config.numberLine && exercise.availableRepresentations.includes('number_line') && (
        <NumberLine min={0} max={100} interactive />
      )}
      {supports.config.visualQuantities && exercise.availableRepresentations.includes('base10_blocks') && (
        <Base10Blocks value={42} showLabels />
      )}

      {/* Micropasos (si están activos) */}
      {supports.config.microStepsEnabled && exercise.microSteps && (
        <MicroSteps
          steps={exercise.microSteps}
          currentStep={supports.currentMicroStep}
          onAdvance={supports.advanceMicroStep}
        />
      )}

      {/* Pistas mostradas */}
      {exercise.hints && (
        <HintPanel hints={exercise.hints} currentIndex={supports.currentHintIndex} />
      )}

      {/* Panel ¿Qué me pide? */}
      {supports.showOperation && exercise.operation && (
        <div className="operation-panel">
          <span className="operation-label">Este problema te pide:</span>
          <span className="operation-value">{exercise.operation}</span>
        </div>
      )}

      {/* Vocabulario */}
      {supports.showVocabulary && exercise.vocabularyTerms && (
        <div className="vocabulary-panel">
          <span className="vocab-title">📖 Vocabulario clave</span>
          {exercise.vocabularyTerms.map((term, i) => (
            <div key={i} className="vocab-item">
              <strong>{term.term}:</strong> {term.definition}
            </div>
          ))}
        </div>
      )}

      {/* Opciones de respuesta (multiple choice) */}
      {exercise.type === 'multiple_choice' && exercise.options && (
        <div className="options-grid">
          {exercise.options.map((option, i) => (
            <button
              key={i}
              className={`option-btn ${
                selectedAnswer === option ? 'selected' : ''
              } ${
                submitted && option === exercise.correctAnswer ? 'correct' : ''
              } ${
                submitted && selectedAnswer === option && !isCorrect ? 'incorrect' : ''
              }`}
              onClick={() => !submitted && setSelectedAnswer(option)}
              disabled={submitted}
            >
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{option}</span>
            </button>
          ))}
        </div>
      )}

      {/* Feedback */}
      {submitted && (
        <div className={`feedback-panel ${isCorrect ? 'correct' : 'incorrect'}`}>
          <p className="feedback-result">
            {isCorrect ? '✅ ¡Correcto!' : '❌ No es la respuesta correcta'}
          </p>
          <p className="feedback-explanation">
            {isCorrect ? exercise.feedbackCorrect : exercise.feedbackIncorrect}
          </p>
          {!isCorrect && (
            <p className="feedback-detail">{exercise.feedbackExplanation}</p>
          )}
          {!isCorrect && (
            <button className="retry-btn" onClick={handleRetry}>
              Intentar de nuevo
            </button>
          )}
        </div>
      )}

      {/* Barra de apoyos */}
      <SupportBar
        config={supports.config}
        exercise={exercise}
        currentHintIndex={supports.currentHintIndex}
        onShowHint={supports.showHint}
        onToggleSolvedExample={supports.toggleSolvedExample}
        onToggleVocabulary={supports.toggleVocabulary}
        onToggleOperation={supports.toggleOperation}
        showSolvedExample={supports.showSolvedExample}
        showVocabulary={supports.showVocabulary}
        showOperation={supports.showOperation}
      />

      {/* Botón enviar */}
      {!submitted && selectedAnswer && (
        <button className="submit-btn" onClick={handleSubmit}>
          Comprobar
        </button>
      )}

      {/* Bloc de notas digital */}
      {supports.config.digitalNotepad && (
        <details className="notepad">
          <summary>📝 Bloc de notas</summary>
          <textarea
            className="notepad-area"
            placeholder="Escribe aquí tus cálculos..."
            rows={4}
          />
        </details>
      )}
    </div>
  );
}

// Función auxiliar para resaltar palabras clave
function highlightKeywords(text: string, keywords: string[]): React.ReactNode {
  const regex = new RegExp(`(${keywords.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) =>
        keywords.some(k => k.toLowerCase() === part.toLowerCase())
          ? <mark key={i} className="keyword-highlight">{part}</mark>
          : part
      )}
    </>
  );
}
