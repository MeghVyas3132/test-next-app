import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    time: new Date().toISOString(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    timestamp: Date.now()
  });
}