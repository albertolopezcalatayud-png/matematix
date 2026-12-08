import { ChevronRight, Check } from 'lucide-react';
import type { MicroStep } from '../../types/exercise';
import './MicroSteps.css';

interface MicroStepsProps {
  steps: MicroStep[];
  currentStep: number;
  onAdvance: () => void;
}

export function MicroSteps({ steps, currentStep, onAdvance }: MicroStepsProps) {
  return (
    <div className="micro-steps">
      <div className="steps-header">
        <span className="steps-title">Paso a paso</span>
        <span className="steps-progress">
          {currentStep + 1} de {steps.length}
        </span>
      </div>

      <div className="steps-track">
        {steps.map((step, i) => (
          <div
            key={step.id}
            className={`step-dot ${
              i < currentStep ? 'completed' :
              i === currentStep ? 'current' : 'pending'
            }`}
          >
            {i < currentStep ? <Check size={12} /> : i + 1}
          </div>
        ))}
      </div>

      <div className="step-content">
        <div className="step-instruction">
          {steps[currentStep].instruction}
        </div>
        {steps[currentStep].hint && (
          <div className="step-hint">
            💡 {steps[currentStep].hint}
          </div>
        )}
      </div>

      {currentStep < steps.length - 1 && (
        <button className="step-advance-btn" onClick={onAdvance}>
          Siguiente paso
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
