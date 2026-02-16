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
    
    // Create a new object for submission that doesn't have areasAtencionOtra
    const { areasAtencionOtra: _, ...submissionDataForSheet } = parsedData.data;

    const submissionData = {
      ...submissionDataForSheet,
      fechaEnvio: new Date().toISOString(),
      areasAtencion: combinedAreas,
    };
    
    await appendToSheet(submissionData);

    return { success: true };
  } catch (error) {
    console.error("Error during submission:", error);
    const errorMessage = error instanceof Error ? error.message : "Hubo un error al procesar tus respuestas.";
    return { success: false, error: errorMessage };
  }
}
