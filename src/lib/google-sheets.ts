"use server";

import { google } from "googleapis";
import type { CoachingFormData } from "@/lib/schema";

// This is the ID of your Google Sheet
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const SHEET_NAME = "Respuestas"; // The name of the sheet (tab) in your spreadsheet

type SubmissionData = Omit<CoachingFormData, "areasAtencionOtra"> & { fechaEnvio: string };


async function getSheetsService() {
  // Make sure you have GOOGLE_SHEETS_CLIENT_EMAIL and GOOGLE_SHEETS_PRIVATE_KEY in your .env file
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}


export async function appendToSheet(data: SubmissionData) {
  try {
    const sheets = await getSheetsService();
    const headers = Object.keys(data);
    
    // Ensure the sheet and headers exist
    await ensureSheetAndHeaders(sheets, headers);

    // The order of values must match the order of headers
    const values = headers.map(header => {
        const value = data[header as keyof typeof data];
        if (Array.isArray(value)) {
            return value.join(", ");
        }
        return value;
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A1`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [values],
      },
    });
  } catch (error) {
    console.error("Error appending to Google Sheet:", error);
    // Re-throw the error to be caught by the server action
    throw new Error("No se pudo guardar la información en la hoja de cálculo.");
  }
}

async function ensureSheetAndHeaders(sheets: any, headers: string[]) {
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID });
    const sheetExists = spreadsheet.data.sheets?.some((s: any) => s.properties?.title === SHEET_NAME);

    if (!sheetExists) {
        await sheets.spreadsheets.batchUpdate({
            spreadsheetId: SPREADSHEET_ID,
            requestBody: {
                requests: [{
                    addSheet: {
                        properties: {
                            title: SHEET_NAME
                        }
                    }
                }]
            }
        });
    }

    const headerRow = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!1:1`,
    });

    if (!headerRow.data.values || headerRow.data.values.length === 0) {
        await sheets.spreadsheets.values.update({
            spreadsheetId: SPREADSHEET_ID,
            range: `${SHEET_NAME}!A1`,
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [headers],
            },
        });
    }
}