// app/api/rsvp/route.ts
import { google } from 'googleapis';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { familiarName, companions } = await req.json();

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Hoja1!A:C',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            familiarName,
            companions,
            new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' }),
          ],
        ],
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error guardando RSVP:', error);
    return NextResponse.json({ ok: false, error: 'Error al guardar' }, { status: 500 });
  }
}