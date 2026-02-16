"use client";

import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface StepControlsProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export function StepControls({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  isSubmitting,
}: StepControlsProps) {
  return (
    <div className="flex justify-between items-center pt-4">
      <div>
        {currentStep > 0 && (
          <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
            Anterior
          </Button>
        )}
      </div>
      <div className="text-sm text-muted-foreground">
        Paso {currentStep + 1} de {totalSteps}
      </div>
      <div>
        {currentStep < totalSteps - 1 && (
          <Button type="button" onClick={onNext}>
            Siguiente
          </Button>
        )}
        {currentStep === totalSteps - 1 && (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              'Finalizar y Enviar'
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
