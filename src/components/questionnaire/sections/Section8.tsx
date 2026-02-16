"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';

export function Section8({ form }: { form: UseFormReturn<CoachingFormData> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 8: Compromiso y Transformación</CardTitle>
        <CardDescription>Para finalizar, reflexionemos sobre tu disposición al cambio y tu visión de futuro.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="nivelCompromiso"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Del 1 al 10, ¿cuál es tu nivel de compromiso para hacer los cambios necesarios en tu vida?</FormLabel>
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
          name="queHaraDiferente"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué estás dispuesto/a a hacer diferente a partir de ahora?</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe acciones concretas o cambios de mentalidad..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="temoresCambio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué temores o dudas tienes sobre este proceso de cambio?</FormLabel>
              <FormControl>
                <Textarea placeholder="Sé honesto/a con tus miedos. Ej: Miedo a fracasar, a lo desconocido, a lo que otros piensen..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="indicadorExito"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cómo sabrás que has tenido éxito? ¿Cuál sería tu principal indicador?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: Sentirme en paz, haber lanzado mi negocio, tener una mejor relación con mi equipo..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mejorVersion"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Describe en unas pocas frases cómo es la mejor versión de ti mismo/a que puedes imaginar.</FormLabel>
              <FormControl>
                <Textarea placeholder="Visualiza y describe a esa persona..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
