import { NextRequest, NextResponse } from 'next/server';
import { MOCK_CLIENTS, MOCK_INVOICES, MOCK_EXCEPTIONS, STATS } from '@/lib/data';
import { Client, Invoice, Exception } from '@/lib/types';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl;
  const entityName = searchParams.get('entity');

  let responseData: { [key: string]: Array<Client | Invoice | Exception> | typeof STATS | string } = {};
  let totalCount: number = 0;

  if (entityName) {
    switch (entityName.toLowerCase()) {
      case 'clients':
        responseData.clients = MOCK_CLIENTS;
        totalCount = MOCK_CLIENTS.length;
        break;
      case 'invoices':
        responseData.invoices = MOCK_INVOICES;
        totalCount = MOCK_INVOICES.length;
        break;
      case 'exceptions':
        responseData.exceptions = MOCK_EXCEPTIONS;
        totalCount = MOCK_EXCEPTIONS.length;
        break;
      default:
        responseData.message = `Unknown entity type: '${entityName}'. Returning all available data.`;
        responseData.clients = MOCK_CLIENTS;
        responseData.invoices = MOCK_INVOICES;
        responseData.exceptions = MOCK_EXCEPTIONS;
        totalCount = MOCK_CLIENTS.length + MOCK_INVOICES.length + MOCK_EXCEPTIONS.length;
        break;
    }
  } else {
    responseData.clients = MOCK_CLIENTS;
    responseData.invoices = MOCK_INVOICES;
    responseData.exceptions = MOCK_EXCEPTIONS;
    totalCount = MOCK_CLIENTS.length + MOCK_INVOICES.length + MOCK_EXCEPTIONS.length;
  }
  
  responseData.stats = STATS;

  return NextResponse.json({
    ok: true,
    data: responseData,
    total: totalCount,
  }, { headers: CORS_HEADERS });
}

export async function POST(request: NextRequest): Promise<Response> {
  const body = await request.json();
  return NextResponse.json({ ok: true, message: 'Demo mode — data not persisted', received: body }, { headers: CORS_HEADERS });
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: CORS_HEADERS });
}