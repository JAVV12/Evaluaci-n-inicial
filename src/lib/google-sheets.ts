"use server";

import { google } from "googleapis";

// This is the ID of your Google Sheet
const SPREADSHEET_ID = "1s-fWKFCiSJt2XmbeH-EajO_C0SN1LNUlcH0a19RSaRQ";
const SHEET_NAME = "Respuestas"; // The name of the sheet (tab) in your spreadsheet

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


export async function appendToSheet(data: Record<string, any>) {
  try {
    const sheets = await getSheetsService();
    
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
    
    const headerResult = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!1:1`,
    });

    let headers = headerResult.data.values?.[0];

    // If no headers, create them from the current data keys and write to sheet
    if (!headers || headers.length === 0) {
        headers = Object.keys(data);
        await sheets.spreadsheets.values.update({
            spreadsheetId: SPREADSHEET_ID,
            range: `${SHEET_NAME}!A1`,
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [headers],
            },
        });
    }

    // Map data to sheet header order
    const values = headers.map(header => {
        const value = data[header];
        if (Array.isArray(value)) {
            return value.join(", ");
        }
        return value ?? ""; // Use empty string for undefined/null values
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
