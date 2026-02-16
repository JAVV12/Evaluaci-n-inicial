"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';

export function Section4({ form }: { form: UseFormReturn<CoachingFormData> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 4: Autoconocimiento y Creencias</CardTitle>
        <CardDescription>Exploremos tu mundo interior y tu percepción sobre ti mismo/a.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="tresFortalezas"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Describe tus 3 principales fortalezas o talentos.</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: 1. Soy muy creativo/a, 2. Aprendo rápido, 3. Sé escuchar a los demás." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tresAspectosMejorar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuáles son 3 aspectos de ti que te gustaría mejorar?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: 1. Mi disciplina, 2. Mi paciencia, 3. Poner límites." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="creenciaLimitante"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuál crees que es tu principal creencia limitante? (Ej: "No soy lo suficientemente bueno/a")</FormLabel>
              <FormControl>
                <Textarea placeholder="Escribe esa idea o pensamiento recurrente que sientes que te frena..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reaccionError"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cómo reaccionas normalmente cuando cometes un error?</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe tu reacción interna y externa..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="concienciaEmocional"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Del 1 al 10, ¿qué tan consciente eres de tus emociones en el día a día?</FormLabel>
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
          name="dialogoInterno"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cómo es tu diálogo interno? ¿Qué tipo de cosas te dices a ti mismo/a?</FormLabel>
              <FormControl>
                <Textarea placeholder="¿Es mayormente crítico, de apoyo, neutro? Da algunos ejemplos..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
