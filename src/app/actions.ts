"use server";

import { z } from "zod";
import { coachingSchema, type CoachingFormData } from "@/lib/schema";
import { appendToSheet } from "@/lib/google-sheets";

export async function submitQuestionnaire(data: CoachingFormData) {
  const parsedData = coachingSchema.safeParse(data);

  if (!parsedData.success) {
    // Log detailed error for debugging
    console.error("Validation failed:", parsedData.error.flatten().fieldErrors);
    return { success: false, error: "Datos inválidos. Por favor, revisa el formulario." };
  }
  
  try {
    const submissionData: Record<string, any> = { ...parsedData.data };

    // Combine 'areasAtencion' and 'areasAtencionOtra'
    const combinedAreas = [...submissionData.areasAtencion];
    const otraIndex = combinedAreas.indexOf("Otra");
    if (otraIndex > -1) {
      combinedAreas.splice(otraIndex, 1);
      if (submissionData.areasAtencionOtra) {
        combinedAreas.push(submissionData.areasAtencionOtra);
      }
    }
    
    // The data sent to sheets should be flat. We join the array here.
    submissionData.areasAtencion = combinedAreas.join(', ');
    delete submissionData.areasAtencionOtra;

    submissionData.fechaEnvio = new Date().toISOString();
    
    await appendToSheet(submissionData);

    return { success: true };
  } catch (error) {
    console.error("Error during submission:", error);
    const errorMessage = error instanceof Error ? error.message : "Hubo un error al procesar tus respuestas.";
    return { success: false, error: errorMessage };
  }
}
