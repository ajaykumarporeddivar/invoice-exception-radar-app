import { NextRequest, NextResponse } from 'next/server';
import { MOCK_CLIENTS, MOCK_INVOICES, MOCK_EXCEPTIONS } from '@/lib/data';
import { Client, Invoice, Exception } from '@/lib/types';

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get('q') || '';
  const type = searchParams.get('type'); // 'clients', 'invoices', 'exceptions'
  const lowerCaseQuery = query.toLowerCase();

  let allResults: Array<Client | Invoice | Exception> = [];

  const searchClients = (q: string): Client[] => MOCK_CLIENTS.filter(client =>
    client.name.toLowerCase().includes(q) ||
    (client.contactPerson && client.contactPerson.toLowerCase().includes(q))
  );

  const searchInvoices = (q: string): Invoice[] => MOCK_INVOICES.filter(invoice =>
    invoice.vendor.toLowerCase().includes(q) ||
    invoice.invoiceNumber.toLowerCase().includes(q) ||
    (invoice.description && invoice.description.toLowerCase().includes(q))
  );

  const searchExceptions = (q: string): Exception[] => MOCK_EXCEPTIONS.filter(exception =>
    exception.type.toLowerCase().includes(q) ||
    exception.description.toLowerCase().includes(q) ||
    (exception.resolutionNotes && exception.resolutionNotes.toLowerCase().includes(q))
  );

  if (!query) {
    allResults = [...MOCK_CLIENTS, ...MOCK_INVOICES, ...MOCK_EXCEPTIONS].slice(0, 5);
  } else if (type) {
    switch (type.toLowerCase()) {
      case 'clients':
        allResults = searchClients(lowerCaseQuery);
        break;
      case 'invoices':
        allResults = searchInvoices(lowerCaseQuery);
        break;
      case 'exceptions':
        allResults = searchExceptions(lowerCaseQuery);
        break;
      default:
        // Invalid type, search all
        allResults = [
          ...searchClients(lowerCaseQuery),
          ...searchInvoices(lowerCaseQuery),
          ...searchExceptions(lowerCaseQuery),
        ];
        break;
    }
  } else {
    // No type specified, search across all entities
    allResults = [
      ...searchClients(lowerCaseQuery),
      ...searchInvoices(lowerCaseQuery),
      ...searchExceptions(lowerCaseQuery),
    ];
  }

  const results = allResults.slice(0, 20);

  return NextResponse.json({
    ok: true,
    data: {
      results: results,
      total: results.length,
      query: query,
    },
  });
}