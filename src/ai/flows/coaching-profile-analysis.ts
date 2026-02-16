'use server';
/**
 * @fileOverview An AI agent that analyzes a coaching questionnaire to provide a diagnostic summary.
 *
 * - analyzeCoachingProfile - A function that handles the coaching profile analysis process.
 * - CoachingProfileAnalysisInput - The input type for the analyzeCoachingProfile function.
 * - CoachingProfileAnalysisOutput - The return type for the analyzeCoachingProfile function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CoachingProfileAnalysisInputSchema = z.object({
  fechaEnvio: z.string().datetime().describe('The date and time the questionnaire was submitted.'),
  dedicacionActual: z.string().describe('Current dedication and work.'),
  rolPrincipal: z.string().describe('Main professional role.'),
  satisfaccionVida: z.number().int().min(1).max(10).describe('Life satisfaction score (1-10).'),
  satisfaccionProfesional: z.number().int().min(1).max(10).describe('Professional satisfaction score (1-10).'),
  areasAtencion: z.array(z.string()).describe('Areas requiring attention (e.g., Carrera / Negocio, Finanzas).'),
  metas12Meses: z.enum(['Sí', 'No', 'Parcialmente']).describe('Goals for the next 12 months.'),
  claridadProposito: z.number().int().min(1).max(10).describe('Clarity of purpose score (1-10).'),
  metas13Anios: z.string().describe('Goals for the next 1-3 years.'),
  sentimientoSiNoCambia: z.string().describe('Feelings if nothing changes.'),
  resultadoCoaching: z.string().describe('Expected outcome from coaching.'),
  principalReto: z.string().describe('Main current challenge.'),
  tiempoReto: z.string().describe('Duration of the challenge.'),
  accionesIntentadas: z.string().describe('Actions already attempted.'),
  nivelBloqueo: z.number().int().min(1).max(10).describe('Level of blockage score (1-10).'),
  areaLimitante: z.string().describe('Limiting area.'),
  tresFortalezas: z.string().describe('Three main strengths.'),
  tresAspectosMejorar: z.string().describe('Three aspects to improve.'),
  creenciaLimitante: z.string().describe('Limiting belief.'),
  reaccionError: z.string().describe('Reaction to errors.'),
  concienciaEmocional: z.number().int().min(1).max(10).describe('Emotional awareness score (1-10).'),
  dialogoInterno: z.string().describe('Internal dialogue.'),
  lideraPersonas: z.enum(['Sí', 'No']).describe('Leads people (Yes/No).'),
  estiloLiderazgo: z.string().describe('Leadership style.'),
  efectividadLiderazgo: z.number().int().min(1).max(10).describe('Leadership effectiveness score (1-10).'),
  tipoLiderDeseado: z.string().describe('Desired type of leader.'),
  comentariosFrecuentes: z.string().describe('Frequent comments received.'),
  gestionEmocionesPresion: z.number().int().min(1).max(10).describe('Emotional management under pressure score (1-10).'),
  reaccionCritica: z.string().describe('Reaction to criticism.'),
  desafioEmocional: z.string().describe('Current emotional challenge.'),
  emocionFrecuente: z.string().describe('Frequent emotion experienced.'),
  habitosPositivos: z.string().describe('Positive habits.'),
  habitoCambiar: z.string().describe('Habit to change.'),
  disciplinaPersonal: z.number().int().min(1).max(10).describe('Personal discipline score (1-10).'),
  rutinaDiaria: z.string().describe('Daily routine.'),
  nivelCompromiso: z.number().int().min(1).max(10).describe('Level of commitment score (1-10).'),
  queHaraDiferente: z.string().describe('What will be done differently.'),
  temoresCambio: z.string().describe('Fears related to change.'),
  indicadorExito: z.string().describe('Indicator of success.'),
  mejorVersion: z.string().describe('Description of the best version of self.'),
});
export type CoachingProfileAnalysisInput = z.infer<typeof CoachingProfileAnalysisInputSchema>;

const CoachingProfileAnalysisOutputSchema = z.object({
  summary: z.string().describe('An AI-generated summary highlighting key coaching themes, strengths, and areas for development.'),
});
export type CoachingProfileAnalysisOutput = z.infer<typeof CoachingProfileAnalysisOutputSchema>;

export async function analyzeCoachingProfile(input: CoachingProfileAnalysisInput): Promise<CoachingProfileAnalysisOutput> {
  return coachingProfileAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'coachingProfileAnalysisPrompt',
  input: { schema: CoachingProfileAnalysisInputSchema },
  output: { schema: CoachingProfileAnalysisOutputSchema },
  prompt: `You are an experienced and empathetic Life and Leadership Coach. Your task is to analyze the following questionnaire data from a client and generate a concise diagnostic summary. This summary should highlight key coaching themes, identify the client's strengths, and pinpoint areas for development.

Focus on qualitative responses from open-ended text fields and integrate insights from numerical ratings where relevant.

--- Questionnaire Data ---
Submission Date: {{{fechaEnvio}}}

Section 1: Contexto Personal y Profesional
Current Dedication: {{{dedicacionActual}}}
Main Role: {{{rolPrincipal}}}
Life Satisfaction (1-10): {{{satisfaccionVida}}}
Professional Satisfaction (1-10): {{{satisfaccionProfesional}}}
Areas for Attention: {{{areasAtencion}}}

Section 2: Claridad de Metas y Dirección
Goals for next 12 Months: {{{metas12Meses}}}
Clarity of Purpose (1-10): {{{claridadProposito}}}
Goals for next 1-3 Years: {{{metas13Anios}}}
Feelings if nothing changes: {{{sentimientoSiNoCambia}}}
Expected Coaching Outcome: {{{resultadoCoaching}}}

Section 3: Retos Actuales
Main Challenge: {{{principalReto}}}
Challenge Duration: {{{tiempoReto}}}
Actions Attempted: {{{accionesIntentadas}}}
Blockage Level (1-10): {{{nivelBloqueo}}}
Limiting Area: {{{areaLimitante}}}

Section 4: Autoconocimiento y Creencias
Three Strengths: {{{tresFortalezas}}}
Three Aspects to Improve: {{{tresAspectosMejorar}}}
Limiting Belief: {{{creenciaLimitante}}}
Reaction to Errors: {{{reaccionError}}}
Emotional Awareness (1-10): {{{concienciaEmocional}}}
Internal Dialogue: {{{dialogoInterno}}}

Section 5: Liderazgo y Relaciones
Leads People: {{{lideraPersonas}}}
Leadership Style: {{{estiloLiderazgo}}}
Leadership Effectiveness (1-10): {{{efectividadLiderazgo}}}
Desired Leader Type: {{{tipoLiderDeseado}}}
Frequent Comments Received: {{{comentariosFrecuentes}}}

Section 6: Gestión Emocional
Emotional Management Under Pressure (1-10): {{{gestionEmocionesPresion}}}
Reaction to Criticism: {{{reaccionCritica}}}
Emotional Challenge: {{{desafioEmocional}}}
Frequent Emotion: {{{emocionFrecuente}}}

Section 7: Hábitos y Disciplina
Positive Habits: {{{habitosPositivos}}}
Habit to Change: {{{habitoCambiar}}}
Personal Discipline (1-10): {{{disciplinaPersonal}}}
Daily Routine: {{{rutinaDiaria}}}

Section 8: Compromiso y Transformación
Commitment Level (1-10): {{{nivelCompromiso}}}
What will be done differently: {{{queHaraDiferente}}}
Fears related to change: {{{temoresCambio}}}
Success Indicator: {{{indicadorExito}}}
Best Version of Self: {{{mejorVersion}}}

--- Analysis Instructions ---
Based on the above, provide a comprehensive summary (approximately 300-500 words) that includes:
1.  **Key Coaching Themes:** What are the overarching topics or patterns that emerge from the client's responses?
2.  **Strengths:** What positive attributes, resources, or capabilities does the client possess?
3.  **Areas for Development:** What specific areas could benefit from coaching intervention to help the client achieve their desired outcomes?

Present this summary in a professional, empathetic, and actionable tone.`,
});

const coachingProfileAnalysisFlow = ai.defineFlow(
  {
    name: 'coachingProfileAnalysisFlow',
    inputSchema: CoachingProfileAnalysisInputSchema,
    outputSchema: CoachingProfileAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  },
);
