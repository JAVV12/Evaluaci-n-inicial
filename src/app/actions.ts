"use server";

import { z } from "zod";
import { analyzeCoachingProfile } from "@/ai/flows/coaching-profile-analysis";
import { coachingSchema, type CoachingFormData } from "@/lib/schema";

export async function submitAndAnalyze(data: CoachingFormData) {
  const parsedData = coachingSchema.safeParse(data);

  if (!parsedData.success) {
    // Log detailed error for debugging
    console.error("Validation failed:", parsedData.error.flatten().fieldErrors);
    return { success: false, error: "Datos inválidos. Por favor, revisa el formulario." };
  }
  
  try {
    const { areasAtencion, areasAtencionOtra, ...restOfData } = parsedData.data;

    // Combine 'areasAtencion' and 'areasAtencionOtra'
    const combinedAreas = [...areasAtencion];
    const otraIndex = combinedAreas.indexOf("Otra");
    if (otraIndex > -1) {
      combinedAreas.splice(otraIndex, 1); // Remove "Otra" placeholder
      if (areasAtencionOtra) {
        combinedAreas.push(areasAtencionOtra); // Add the custom value
      }
    }

    const aiInput = {
      ...restOfData,
      fechaEnvio: new Date().toISOString(),
      areasAtencion: combinedAreas,
    };
    
    // Zod schema from the AI flow for final validation before calling
    const CoachingProfileAnalysisInputSchema = z.object({
      fechaEnvio: z.string().datetime(),
      dedicacionActual: z.string(),
      rolPrincipal: z.string(),
      satisfaccionVida: z.number().int().min(1).max(10),
      satisfaccionProfesional: z.number().int().min(1).max(10),
      areasAtencion: z.array(z.string()),
      metas12Meses: z.enum(['Sí', 'No', 'Parcialmente']),
      claridadProposito: z.number().int().min(1).max(10),
      metas13Anios: z.string(),
      sentimientoSiNoCambia: z.string(),
      resultadoCoaching: z.string(),
      principalReto: z.string(),
      tiempoReto: z.string(),
      accionesIntentadas: z.string(),
      nivelBloqueo: z.number().int().min(1).max(10),
      areaLimitante: z.string(),
      tresFortalezas: z.string(),
      tresAspectosMejorar: z.string(),
      creenciaLimitante: z.string(),
      reaccionError: z.string(),
      concienciaEmocional: z.number().int().min(1).max(10),
      dialogoInterno: z.string(),
      lideraPersonas: z.enum(['Sí', 'No']),
      estiloLiderazgo: z.string(),
      efectividadLiderazgo: z.number().int().min(1).max(10),
      tipoLiderDeseado: z.string(),
      comentariosFrecuentes: z.string(),
      gestionEmocionesPresion: z.number().int().min(1).max(10),
      reaccionCritica: z.string(),
      desafioEmocional: z.string(),
      emocionFrecuente: z.string(),
      habitosPositivos: z.string(),
      habitoCambiar: z.string(),
      disciplinaPersonal: z.number().int().min(1).max(10),
      rutinaDiaria: z.string(),
      nivelCompromiso: z.number().int().min(1).max(10),
      queHaraDiferente: z.string(),
      temoresCambio: z.string(),
      indicadorExito: z.string(),
      mejorVersion: z.string(),
    });

    const validatedAiInput = CoachingProfileAnalysisInputSchema.parse(aiInput);

    const result = await analyzeCoachingProfile(validatedAiInput);

    // This log simulates sending data to the specified Java backend / Google Sheets
    console.log("Data successfully processed and would be sent to external service:", validatedAiInput);

    return { success: true, analysis: result.summary };
  } catch (error) {
    console.error("Error during submission or AI analysis:", error);
    const errorMessage = error instanceof z.ZodError 
      ? "Mismatch between form data and AI input schema."
      : "Hubo un error al analizar tus respuestas.";
    return { success: false, error: errorMessage };
  }
}
