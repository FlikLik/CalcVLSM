// src/components/calculator/CalculationSteps.tsx
import type { CalculationStep } from '../../types/subnet';

interface Props {
  steps: CalculationStep[];
}

export const CalculationSteps = ({ steps }: Props) => {
  if (steps.length === 0) return null;

  return (
    <div className="mt-8 bg-blue-50 p-6 rounded-lg border border-blue-200">
      <h2 className="text-xl font-bold mb-4 text-blue-900">Procedimiento Paso a Paso</h2>
      <ol className="list-decimal list-inside space-y-2 text-blue-800">
        {steps.map((step) => (
          <li key={step.stepNumber} className="leading-relaxed">
            {step.description}
          </li>
        ))}
      </ol>
    </div>
  );
};