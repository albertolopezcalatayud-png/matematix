import { useState, useCallback, useMemo } from 'react';
import type { ProcessProfile, SupportConfig, SupportUsageRecord, Exercise } from '../types/exercise';

// Genera la configuración de apoyos a partir del perfil de procesos
function generateSupportConfig(profile: ProcessProfile): SupportConfig {
  return {
    // Nivel 1: Acceso (automáticos si proceso ≤ 2)
    numberLine: profile.P1_sentido_numerico <= 2,
    visualQuantities: profile.P1_sentido_numerico <= 2,
    simplifiedLanguage: profile.P4_comprension_enunciado <= 2,
    highlightedKeywords: profile.P4_comprension_enunciado <= 2,
    dataAlwaysVisible: profile.P2_memoria_trabajo <= 2,
    digitalNotepad: profile.P2_memoria_trabajo <= 2,

    // Nivel 2: Activables (disponibles si proceso ≤ 3)
    progressiveHints: true, // Siempre disponibles
    solvedExample: true,    // Siempre disponibles
    vocabularyHelp: profile.P4_comprension_enunciado <= 3,
    operationIdentifier: profile.P4_comprension_enunciado <= 3,
    multiplicationTable: profile.P5_calculo_procedimental <= 3,
    stepByStepAlgorithm: profile.P5_calculo_procedimental <= 3,

    // Nivel 3: Micropasos (automáticos si proceso ≤ 2)
    microStepsEnabled: profile.P2_memoria_trabajo <= 2 || profile.P5_calculo_procedimental <= 2,
    intermediateCheck: profile.P5_calculo_procedimental <= 2,
    structureHints: profile.P6_razonamiento_logico <= 2,
  };
}

interface UseSupportReturn {
  config: SupportConfig;
  currentHintIndex: number;
  showHint: () => string | null;
  resetHints: () => void;
  showSolvedExample: boolean;
  toggleSolvedExample: () => void;
  showVocabulary: boolean;
  toggleVocabulary: () => void;
  showOperation: boolean;
  toggleOperation: () => void;
  currentMicroStep: number;
  advanceMicroStep: () => void;
  resetMicroSteps: () => void;
  recordUsage: (exerciseId: string, correct: boolean, timeSpent: number, attempts: number) => SupportUsageRecord;
  usedSupports: string[];
}

export function useSupports(profile: ProcessProfile, exercise: Exercise): UseSupportReturn {
  const config = useMemo(() => generateSupportConfig(profile), [profile]);

  const [currentHintIndex, setCurrentHintIndex] = useState(-1);
  const [showSolvedExample, setShowSolvedExample] = useState(false);
  const [showVocabulary, setShowVocabulary] = useState(false);
  const [showOperation, setShowOperation] = useState(false);
  const [currentMicroStep, setCurrentMicroStep] = useState(0);
  const [usedSupports, setUsedSupports] = useState<string[]>([]);

  const trackSupport = useCallback((supportId: string) => {
    setUsedSupports(prev =>
      prev.includes(supportId) ? prev : [...prev, supportId]
    );
  }, []);

  const showHint = useCallback(() => {
    if (!exercise.hints || currentHintIndex >= exercise.hints.length - 1) return null;
    const nextIndex = currentHintIndex + 1;
    setCurrentHintIndex(nextIndex);
    trackSupport(`hint_${nextIndex}`);
    return exercise.hints[nextIndex];
  }, [currentHintIndex, exercise.hints, trackSupport]);

  const resetHints = useCallback(() => setCurrentHintIndex(-1), []);

  const toggleSolvedExample = useCallback(() => {
    setShowSolvedExample(prev => {
      if (!prev) trackSupport('solved_example');
      return !prev;
    });
  }, [trackSupport]);

  const toggleVocabulary = useCallback(() => {
    setShowVocabulary(prev => {
      if (!prev) trackSupport('vocabulary');
      return !prev;
    });
  }, [trackSupport]);

  const toggleOperation = useCallback(() => {
    setShowOperation(prev => {
      if (!prev) trackSupport('operation_identifier');
      return !prev;
    });
  }, [trackSupport]);

  const advanceMicroStep = useCallback(() => {
    if (exercise.microSteps && currentMicroStep < exercise.microSteps.length - 1) {
      setCurrentMicroStep(prev => prev + 1);
      trackSupport('micro_steps');
    }
  }, [currentMicroStep, exercise.microSteps, trackSupport]);

  const resetMicroSteps = useCallback(() => setCurrentMicroStep(0), []);

  const recordUsage = useCallback(
    (exerciseId: string, correct: boolean, timeSpent: number, attempts: number): SupportUsageRecord => ({
      exerciseId,
      timestamp: new Date(),
      supportsUsed: [...usedSupports],
      microStepsNeeded: usedSupports.includes('micro_steps'),
      hintsUsed: usedSupports.filter(s => s.startsWith('hint_')).length,
      solvedExampleViewed: usedSupports.includes('solved_example'),
      representationsUsed: usedSupports.filter(s => s.startsWith('repr_')),
      timeSpent,
      correct,
      attemptsBeforeCorrect: attempts,
    }),
    [usedSupports]
  );

  return {
    config,
    currentHintIndex,
    showHint,
    resetHints,
    showSolvedExample,
    toggleSolvedExample,
    showVocabulary,
    toggleVocabulary,
    showOperation,
    toggleOperation,
    currentMicroStep,
    advanceMicroStep,
    resetMicroSteps,
    recordUsage,
    usedSupports,
  };
}

export { generateSupportConfig };
