"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';

export function Section7({ form }: { form: UseFormReturn<CoachingFormData> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 7: Hábitos y Disciplina</CardTitle>
        <CardDescription>Las rutinas y hábitos son la base de la transformación. Hablemos de los tuyos.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="habitosPositivos"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué hábitos positivos tienes actualmente?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: Hago ejercicio 3 veces por semana, medito por las mañanas, leo antes de dormir..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="habitoCambiar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Si pudieras cambiar un hábito inmediatamente, ¿cuál sería?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: Dejar de procrastinar, acostarme más temprano, ser menos reactivo..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="disciplinaPersonal"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Del 1 al 10, ¿cómo calificarías tu nivel de disciplina personal?</FormLabel>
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
          name="rutinaDiaria"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Describe brevemente tu rutina diaria típica.</FormLabel>
              <FormControl>
                <Textarea placeholder="Desde que te levantas hasta que te acuestas..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
