"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';

export function Section2({ form }: { form: UseFormReturn<CoachingFormData> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 2: Claridad de Metas y Dirección</CardTitle>
        <CardDescription>Ahora, exploremos tus aspiraciones y el rumbo que deseas tomar.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="metas12Meses"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>¿Tienes metas claras y definidas para los próximos 12 meses?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-8"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Sí" />
                    </FormControl>
                    <FormLabel className="font-normal">Sí</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="No" />
                    </FormControl>
                    <FormLabel className="font-normal">No</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Parcialmente" />
                    </FormControl>
                    <FormLabel className="font-normal">Parcialmente</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="claridadProposito"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Del 1 al 10, ¿qué tan claro sientes que es tu propósito de vida?</FormLabel>
              <FormControl>
                <div className="flex items-center gap-4">
                  <Slider
                    min={1}
                    max={10}
                    step={1}
                    defaultValue={[field.value]}
                    onValueChange={(value) => field.onChange(value[0])}
                  />
                  <span className="font-bold text-primary w-10 text-center">{field.value}</span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="metas13Anios"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué te gustaría lograr en los próximos 1-3 años?</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe tus metas profesionales y personales..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="sentimientoSiNoCambia"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cómo te sentirías si nada cambiara en los próximos 2 años?</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe tus emociones y pensamientos al respecto..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="resultadoCoaching"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuál sería el resultado más importante que te gustaría obtener de este proceso de coaching?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: Tener más confianza, encontrar un nuevo rumbo profesional, mejorar mis relaciones..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
