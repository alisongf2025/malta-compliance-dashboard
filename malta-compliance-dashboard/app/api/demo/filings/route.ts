export async function GET() {
  // Demo data: tweak to simulate AMBER/RED by changing statuses or due dates
  const filings = [
    { id: '1', type: 'VAT RETURN (Quarterly)', period: 'Q2 2025', dueDate: '2025-07-15', status: 'SUBMITTED' },
    { id: '2', type: 'VAT RETURN (Quarterly)', period: 'Q3 2025', dueDate: '2025-10-15', status: 'DUE' },
    { id: '3', type: 'MBR Annual Return', period: 'Anniv 2025', dueDate: '2025-09-12', status: 'DUE' }
  ];
  const traffic = 'AMBER';
  return Response.json({ filings, traffic });
}
