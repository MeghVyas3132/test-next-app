import { NextResponse } from 'next/server';

export async function GET() {
  const randomData = {
    number: Math.floor(Math.random() * 100),
    boolean: Math.random() > 0.5,
    string: Math.random().toString(36).substring(7),
    array: Array.from({ length: 5 }, () => Math.floor(Math.random() * 100)),
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(randomData);
}