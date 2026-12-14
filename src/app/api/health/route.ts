import { NextResponse } from 'next/server';

export async function GET() {
  // Opcional: puedes añadir un log si quieres verificar que se llama al endpoint
  // console.log('Health check endpoint was called');
  return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() }, { status: 200 });
}