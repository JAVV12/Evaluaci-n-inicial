"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

export function Section3({ form }: { form: UseFormReturn<CoachingFormData> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 3: Retos Actuales</CardTitle>
        <CardDescription>Identifiquemos los obstáculos que estás enfrentando.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="principalReto"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuál es tu principal reto o desafío en este momento?</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe la situación que más te preocupa o limita..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tiempoReto"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuánto tiempo llevas enfrentando este reto?</FormLabel>
              <FormControl>
                <Input placeholder="Ej: Un par de meses, desde el año pasado..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="accionesIntentadas"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Qué acciones o soluciones has intentado hasta ahora?</FormLabel>
              <FormControl>
                <Textarea placeholder="Enumera las estrategias que has probado..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="nivelBloqueo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Del 1 al 10, ¿qué tan bloqueado/a o estancado/a te sientes con este reto?</FormLabel>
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
          name="areaLimitante"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿En qué área de tu vida sientes que esta situación te está limitando más?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: En mi crecimiento profesional, en mi paz mental, en mis relaciones familiares..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
