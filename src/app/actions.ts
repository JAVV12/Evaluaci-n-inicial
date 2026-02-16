"use server";

import { z } from "zod";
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

    const submissionData = {
      ...restOfData,
      fechaEnvio: new Date().toISOString(),
      areasAtencion: combinedAreas,
    };
    
    // This log simulates sending data to the specified Java backend / Google Sheets
    // The user will perform the analysis.
    console.log("Data successfully processed and would be sent to external service for analysis:", submissionData);

    return { success: true };
  } catch (error) {
    console.error("Error during submission:", error);
    const errorMessage = "Hubo un error al procesar tus respuestas.";
    return { success: false, error: errorMessage };
  }
}
