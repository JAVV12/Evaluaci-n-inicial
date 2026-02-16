"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { UseFormReturn } from 'react-hook-form';
import { Loader2 } from 'lucide-react';

import { coachingSchema, type CoachingFormData } from '@/lib/schema';
import { Form } from '@/components/ui/form';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { submitAndAnalyze } from '@/app/actions';

import { Section1, Section2, Section3, Section4, Section5, Section6, Section7, Section8 } from './sections';
import { StepControls } from './StepControls';
import { AnalysisDialog } from './AnalysisDialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type SectionComponent = React.FC<{ form: UseFormReturn<CoachingFormData> }>;

const steps: {
  component: SectionComponent;
  fields: (keyof CoachingFormData)[];
}[] = [
  { component: Section1, fields: ['dedicacionActual', 'rolPrincipal', 'satisfaccionVida', 'satisfaccionProfesional', 'areasAtencion', 'areasAtencionOtra'] },
  { component: Section2, fields: ['metas12Meses', 'claridadProposito', 'metas13Anios', 'sentimientoSiNoCambia', 'resultadoCoaching'] },
  { component: Section3, fields: ['principalReto', 'tiempoReto', 'accionesIntentadas', 'nivelBloqueo', 'areaLimitante'] },
  { component: Section4, fields: ['tresFortalezas', 'tresAspectosMejorar', 'creenciaLimitante', 'reaccionError', 'concienciaEmocional', 'dialogoInterno'] },
  { component: Section5, fields: ['lideraPersonas', 'estiloLiderazgo', 'efectividadLiderazgo', 'tipoLiderDeseado', 'comentariosFrecuentes'] },
  { component: Section6, fields: ['gestionEmocionesPresion', 'reaccionCritica', 'desafioEmocional', 'emocionFrecuente'] },
  { component: Section7, fields: ['habitosPositivos', 'habitoCambiar', 'disciplinaPersonal', 'rutinaDiaria'] },
  { component: Section8, fields: ['nivelCompromiso', 'queHaraDiferente', 'temoresCambio', 'indicadorExito', 'mejorVersion'] },
];

export function QuestionnaireForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { toast } = useToast();

  const form = useForm<CoachingFormData>({
    resolver: zodResolver(coachingSchema),
    mode: 'onChange',
    defaultValues: {
      satisfaccionVida: 5,
      satisfaccionProfesional: 5,
      claridadProposito: 5,
      nivelBloqueo: 5,
      concienciaEmocional: 5,
      efectividadLiderazgo: 5,
      gestionEmocionesPresion: 5,
      disciplinaPersonal: 5,
      nivelCompromiso: 5,
      areasAtencion: [],
    },
  });

  const processForm = async (data: CoachingFormData) => {
    setIsSubmitting(true);
    const result = await submitAndAnalyze(data);
    setIsSubmitting(false);

    if (result.success && result.analysis) {
      setAnalysisResult(result.analysis);
      setIsDialogOpen(true);
      setFormSubmitted(true);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error en el envío',
        description: result.error || 'No se pudo completar el cuestionario.',
      });
    }
  };
  
  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const isValid = await form.trigger(fields, { shouldFocus: true });
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };
  
  const progressValue = ((currentStep + 1) / steps.length) * 100;
  const CurrentSection = steps[currentStep].component;

  if (formSubmitted && !isDialogOpen) {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="text-2xl text-center">¡Gracias!</CardTitle>
                <CardDescription className="text-center">
                    Tu cuestionario ha sido enviado con éxito.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground">Recibirás un resumen de tu diagnóstico en breve.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <Progress value={progressValue} className="w-full" />
        <Form {...form}>
          <form onSubmit={form.handleSubmit(processForm)} className="space-y-8">
            <CurrentSection form={form} />
            <StepControls
              currentStep={currentStep}
              totalSteps={steps.length}
              onNext={nextStep}
              onBack={prevStep}
              isSubmitting={isSubmitting}
            />
          </form>
        </Form>
      </div>
      <AnalysisDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        analysis={analysisResult || ''}
      />
    </>
  );
}
