"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';

export function Section5({ form }: { form: UseFormReturn<CoachingFormData> }) {
  const watchLideraPersonas = form.watch('lideraPersonas');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 5: Liderazgo y Relaciones</CardTitle>
        <CardDescription>Entendamos cómo interactúas y lideras a otros.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="lideraPersonas"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>¿Lideras personas en tu rol actual (equipos, proyectos, etc.)?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-8"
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
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {watchLideraPersonas === 'Sí' && (
          <>
            <FormField
              control={form.control}
              name="estiloLiderazgo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>¿Cómo describirías tu estilo de liderazgo?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Ej: Democrático, autoritario, laissez-faire, coach..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="efectividadLiderazgo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Del 1 al 10, ¿qué tan efectivo/a te consideras como líder?</FormLabel>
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
              name="tipoLiderDeseado"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>¿Qué tipo de líder te gustaría ser?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe las cualidades y comportamientos de tu 'yo' líder ideal..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}
        <FormField
          control={form.control}
          name="comentariosFrecuentes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué comentarios o feedback recibes frecuentemente de colegas, jefes o colaboradores?</FormLabel>
              <FormControl>
                <Textarea placeholder="Tanto positivos como áreas de mejora..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
