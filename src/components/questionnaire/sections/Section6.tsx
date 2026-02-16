"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

export function Section6({ form }: { form: UseFormReturn<CoachingFormData> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 6: Gestión Emocional</CardTitle>
        <CardDescription>Profundicemos en cómo experimentas y manejas tus emociones.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="gestionEmocionesPresion"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Del 1 al 10, ¿cómo calificarías tu habilidad para gestionar tus emociones bajo presión?</FormLabel>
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
          name="reaccionCritica"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cómo reaccionas ante la crítica o el feedback constructivo?</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe tu reacción inicial y cómo procesas la información..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="desafioEmocional"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuál es tu principal desafío a nivel emocional en este momento?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: Manejar el estrés, la ansiedad, la frustración..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="emocionFrecuente"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué emoción experimentas con más frecuencia en tu día a día?</FormLabel>
              <FormControl>
                <Input placeholder="Ej: Alegría, preocupación, entusiasmo, cansancio..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
