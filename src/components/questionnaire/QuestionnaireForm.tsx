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
import { submitQuestionnaire } from '@/app/actions';

import { Section1, Section2, Section3, Section4, Section5, Section6, Section7, Section8 } from './sections';
import { StepControls } from './StepControls';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type SectionComponent = React.FC<{ form: UseFormReturn<CoachingFormData> }>;

const steps: {
  component: SectionComponent;
  fields: (keyof CoachingFormData)[];
}[] = [
  { component: Section1, fields: ['nombreCliente', 'dedicacionActual', 'rolPrincipal', 'satisfaccionVida', 'satisfaccionProfesional', 'areasAtencion', 'areasAtencionOtra'] },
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
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { toast } = useToast();

  const form = useForm<CoachingFormData>({
    resolver: zodResolver(coachingSchema),
    mode: 'onChange',
    defaultValues: {
      // Section 1
      nombreCliente: "",
      dedicacionActual: "",
      rolPrincipal: "",
      satisfaccionVida: 5,
      satisfaccionProfesional: 5,
      areasAtencion: [],
      areasAtencionOtra: "",

      // Section 2
      metas12Meses: undefined,
      claridadProposito: 5,
      metas13Anios: "",
      sentimientoSiNoCambia: "",
      resultadoCoaching: "",

      // Section 3
      principalReto: "",
      tiempoReto: "",
      accionesIntentadas: "",
      nivelBloqueo: 5,
      areaLimitante: "",

      // Section 4
      tresFortalezas: "",
      tresAspectosMejorar: "",
      creenciaLimitante: "",
      reaccionError: "",
      concienciaEmocional: 5,
      dialogoInterno: "",

      // Section 5
      lideraPersonas: undefined,
      estiloLiderazgo: "",
      efectividadLiderazgo: 5,
      tipoLiderDeseado: "",
      comentariosFrecuentes: "",
      
      // Section 6
      gestionEmocionesPresion: 5,
      reaccionCritica: "",
      desafioEmocional: "",
      emocionFrecuente: "",

      // Section 7
      habitosPositivos: "",
      habitoCambiar: "",
      disciplinaPersonal: 5,
      rutinaDiaria: "",

      // Section 8
      nivelCompromiso: 5,
      queHaraDiferente: "",
      temoresCambio: "",
      indicadorExito: "",
      mejorVersion: "",
    },
  });

  const processForm = async (data: CoachingFormData) => {
    setIsSubmitting(true);
    const result = await submitQuestionnaire(data);
    setIsSubmitting(false);

    if (result.success) {
      setFormSubmitted(true);
      toast({
        title: 'Cuestionario Enviado',
        description: 'Tus respuestas han sido enviadas con éxito a la hoja de cálculo.',
      });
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

  if (formSubmitted) {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="text-2xl text-center">¡Gracias!</CardTitle>
                <CardDescription className="text-center">
                    Tu cuestionario ha sido enviado con éxito.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground">Gracias por completar el cuestionario. Me pondré en contacto contigo pronto.</p>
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
    </>
  );
}
