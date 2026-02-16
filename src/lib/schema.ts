import { z } from "zod";

const requiredString = z.string({ required_error: "Este campo es requerido." }).min(1, "Este campo es requerido.");
const requiredNumber = z.coerce.number({ invalid_type_error: "Debe ser un número." }).min(1, "El valor debe ser entre 1 y 10.").max(10, "El valor debe ser entre 1 y 10.");

export const coachingSchema = z.object({
  // Section 1
  nombreCliente: requiredString,
  dedicacionActual: requiredString,
  rolPrincipal: requiredString,
  satisfaccionVida: requiredNumber,
  satisfaccionProfesional: requiredNumber,
  areasAtencion: z.array(z.string()).min(1, "Selecciona al menos un área."),
  areasAtencionOtra: z.string().optional(),

  // Section 2
  metas12Meses: z.enum(["Sí", "No", "Parcialmente"], { required_error: "Selecciona una opción." }),
  claridadProposito: requiredNumber,
  metas13Anios: requiredString,
  sentimientoSiNoCambia: requiredString,
  resultadoCoaching: requiredString,

  // Section 3
  principalReto: requiredString,
  tiempoReto: requiredString,
  accionesIntentadas: requiredString,
  nivelBloqueo: requiredNumber,
  areaLimitante: requiredString,

  // Section 4
  tresFortalezas: requiredString,
  tresAspectosMejorar: requiredString,
  creenciaLimitante: requiredString,
  reaccionError: requiredString,
  concienciaEmocional: requiredNumber,
  dialogoInterno: requiredString,

  // Section 5
  lideraPersonas: z.enum(["Sí", "No"], { required_error: "Selecciona una opción." }),
  estiloLiderazgo: z.string().optional(),
  efectividadLiderazgo: requiredNumber.optional(),
  tipoLiderDeseado: z.string().optional(),
  comentariosFrecuentes: requiredString,
  
  // Section 6
  gestionEmocionesPresion: requiredNumber,
  reaccionCritica: requiredString,
  desafioEmocional: requiredString,
  emocionFrecuente: requiredString,

  // Section 7
  habitosPositivos: requiredString,
  habitoCambiar: requiredString,
  disciplinaPersonal: requiredNumber,
  rutinaDiaria: requiredString,

  // Section 8
  nivelCompromiso: requiredNumber,
  queHaraDiferente: requiredString,
  temoresCambio: requiredString,
  indicadorExito: requiredString,
  mejorVersion: requiredString,
}).superRefine((data, ctx) => {
  if (data.areasAtencion.includes("Otra") && (!data.areasAtencionOtra || data.areasAtencionOtra.trim() === "")) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Por favor, especifica el valor para 'Otra'.",
      path: ["areasAtencionOtra"],
    });
  }
  if (data.lideraPersonas === 'Sí') {
    if (!data.estiloLiderazgo?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Este campo es requerido.",
        path: ['estiloLiderazgo']
      });
    }
    if (data.efectividadLiderazgo === undefined || data.efectividadLiderazgo === null) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Este campo es requerido.",
        path: ['efectividadLiderazgo']
      });
    }
    if (!data.tipoLiderDeseado?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Este campo es requerido.",
        path: ['tipoLiderDeseado']
      });
    }
  }
});

export type CoachingFormData = z.infer<typeof coachingSchema>;
