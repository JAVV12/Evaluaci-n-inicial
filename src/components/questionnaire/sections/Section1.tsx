"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { CoachingFormData } from '@/lib/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';

const areasAtencionOptions = [
  { id: 'Carrera / Negocio', label: 'Carrera / Negocio' },
  { id: 'Finanzas', label: 'Finanzas' },
  { id: 'Relaciones', label: 'Relaciones' },
  { id: 'Salud', label: 'Salud' },
  { id: 'Liderazgo', label: 'Liderazgo' },
  { id: 'Propósito', label: 'Propósito' },
  { id: 'Gestión emocional', label: 'Gestión emocional' },
  { id: 'Otra', label: 'Otra' },
];

export function Section1({ form }: { form: UseFormReturn<CoachingFormData> }) {
  const watchAreasAtencion = form.watch('areasAtencion');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sección 1: Contexto Personal y Profesional</CardTitle>
        <CardDescription>Comencemos por entender tu situación actual.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="nombreCliente"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre completo</FormLabel>
              <FormControl>
                <Input placeholder="Tu nombre completo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="dedicacionActual"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿A qué te dedicas actualmente? ¿Cuál es tu trabajo?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ej: Soy desarrollador de software en una startup tecnológica..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rolPrincipal"
          render={({ field }) => (
            <FormItem>
              <FormLabel>¿Cuál es tu rol principal en tu vida profesional?</FormLabel>
              <FormControl>
                <Input placeholder="Ej: CEO, Manager, Líder de equipo, Contribuidor individual..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="satisfaccionVida"
          render={({ field }) => (
            <FormItem>
              <FormLabel>En una escala del 1 al 10, ¿qué tan satisfecho/a te sientes con tu vida en general?</FormLabel>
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
          name="satisfaccionProfesional"
          render={({ field }) => (
            <FormItem>
              <FormLabel>En una escala del 1 al 10, ¿qué tan satisfecho/a te sientes con tu vida profesional?</FormLabel>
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
          name="areasAtencion"
          render={() => (
            <FormItem>
              <FormLabel>¿Cuáles de las siguientes áreas de tu vida requieren más atención?</FormLabel>
              <FormDescription>Puedes seleccionar múltiples opciones.</FormDescription>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                {areasAtencionOptions.map((item) => (
                  <FormField
                    key={item.id}
                    control={form.control}
                    name="areasAtencion"
                    render={({ field }) => {
                      return (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item.id])
                                  : field.onChange(field.value?.filter((value) => value !== item.id));
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        {watchAreasAtencion?.includes('Otra') && (
            <FormField
            control={form.control}
            name="areasAtencionOtra"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Por favor, especifica el área "Otra"</FormLabel>
                <FormControl>
                    <Input placeholder="Ej: Desarrollo personal, espiritualidad..." {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        )}
      </CardContent>
    </Card>
  );
}
