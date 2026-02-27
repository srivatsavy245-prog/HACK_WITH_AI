// Mock GST data for the reconciliation engine

export interface GSTEntity {
  id: string;
  gstin: string;
  name: string;
  type: 'taxpayer' | 'supplier' | 'buyer';
  riskScore: number;
  complianceScore: number;
  state: string;
  totalInvoices: number;
  totalITC: number;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  supplierGSTIN: string;
  supplierName: string;
  buyerGSTIN: string;
  buyerName: string;
  amount: number;
  taxAmount: number;
  date: string;
  status: 'matched' | 'mismatched' | 'missing' | 'duplicate';
  mismatchType?: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  source: 'GSTR-1' | 'GSTR-2B' | 'GSTR-3B' | 'e-Invoice' | 'e-Way Bill';
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'taxpayer' | 'invoice' | 'return' | 'ewayBill';
  x: number;
  y: number;
  risk: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
  type: 'supplies' | 'claims' | 'files' | 'references';
}

export interface AuditTrail {
  id: string;
  timestamp: string;
  action: string;
  entity: string;
  details: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  chain: string[];
}

export const taxpayers: GSTEntity[] = [
  { id: '1', gstin: '27AABCU9603R1ZM', name: 'Reliance Industries Ltd', type: 'taxpayer', riskScore: 12, complianceScore: 94, state: 'Maharashtra', totalInvoices: 4520, totalITC: 234500000 },
  { id: '2', gstin: '29AADCB2230M1ZP', name: 'Infosys Technologies', type: 'taxpayer', riskScore: 8, complianceScore: 97, state: 'Karnataka', totalInvoices: 3200, totalITC: 189000000 },
  { id: '3', gstin: '33AABCT1332L1ZP', name: 'Tata Consultancy', type: 'taxpayer', riskScore: 15, complianceScore: 91, state: 'Tamil Nadu', totalInvoices: 2800, totalITC: 156000000 },
  { id: '4', gstin: '07AAACW8590R1ZU', name: 'Wipro Limited', type: 'supplier', riskScore: 45, complianceScore: 72, state: 'Delhi', totalInvoices: 1900, totalITC: 98000000 },
  { id: '5', gstin: '24AADCS5765D1ZN', name: 'Sun Pharma Labs', type: 'supplier', riskScore: 62, complianceScore: 58, state: 'Gujarat', totalInvoices: 890, totalITC: 45000000 },
  { id: '6', gstin: '36AABCM7891K1ZQ', name: 'Matrix Corp', type: 'buyer', riskScore: 78, complianceScore: 42, state: 'Telangana', totalInvoices: 340, totalITC: 12000000 },
  { id: '7', gstin: '19AADCE4523R1ZL', name: 'Eastern Traders', type: 'buyer', riskScore: 85, complianceScore: 35, state: 'West Bengal', totalInvoices: 120, totalITC: 5600000 },
  { id: '8', gstin: '32AABCR6789P1ZM', name: 'Southern Steel Works', type: 'supplier', riskScore: 55, complianceScore: 65, state: 'Kerala', totalInvoices: 670, totalITC: 34000000 },
];

export const invoices: Invoice[] = [
  { id: 'INV001', invoiceNo: 'INV-2024-001', supplierGSTIN: '27AABCU9603R1ZM', supplierName: 'Reliance Industries', buyerGSTIN: '29AADCB2230M1ZP', buyerName: 'Infosys Technologies', amount: 1250000, taxAmount: 225000, date: '2024-01-15', status: 'matched', riskLevel: 'low', source: 'GSTR-1' },
  { id: 'INV002', invoiceNo: 'INV-2024-002', supplierGSTIN: '33AABCT1332L1ZP', supplierName: 'Tata Consultancy', buyerGSTIN: '07AAACW8590R1ZU', buyerName: 'Wipro Limited', amount: 890000, taxAmount: 160200, date: '2024-01-18', status: 'mismatched', mismatchType: 'Amount Difference', riskLevel: 'high', source: 'GSTR-2B' },
  { id: 'INV003', invoiceNo: 'INV-2024-003', supplierGSTIN: '24AADCS5765D1ZN', supplierName: 'Sun Pharma Labs', buyerGSTIN: '36AABCM7891K1ZQ', buyerName: 'Matrix Corp', amount: 2340000, taxAmount: 421200, date: '2024-01-20', status: 'missing', mismatchType: 'Missing in GSTR-2B', riskLevel: 'critical', source: 'GSTR-1' },
  { id: 'INV004', invoiceNo: 'INV-2024-004', supplierGSTIN: '07AAACW8590R1ZU', supplierName: 'Wipro Limited', buyerGSTIN: '27AABCU9603R1ZM', buyerName: 'Reliance Industries', amount: 560000, taxAmount: 100800, date: '2024-01-22', status: 'matched', riskLevel: 'low', source: 'e-Invoice' },
  { id: 'INV005', invoiceNo: 'INV-2024-005', supplierGSTIN: '36AABCM7891K1ZQ', supplierName: 'Matrix Corp', buyerGSTIN: '33AABCT1332L1ZP', buyerName: 'Tata Consultancy', amount: 1780000, taxAmount: 320400, date: '2024-02-01', status: 'duplicate', mismatchType: 'Duplicate Invoice', riskLevel: 'medium', source: 'GSTR-1' },
  { id: 'INV006', invoiceNo: 'INV-2024-006', supplierGSTIN: '19AADCE4523R1ZL', supplierName: 'Eastern Traders', buyerGSTIN: '24AADCS5765D1ZN', buyerName: 'Sun Pharma Labs', amount: 430000, taxAmount: 77400, date: '2024-02-05', status: 'mismatched', mismatchType: 'GSTIN Mismatch', riskLevel: 'high', source: 'GSTR-2B' },
  { id: 'INV007', invoiceNo: 'INV-2024-007', supplierGSTIN: '32AABCR6789P1ZM', supplierName: 'Southern Steel Works', buyerGSTIN: '29AADCB2230M1ZP', buyerName: 'Infosys Technologies', amount: 3200000, taxAmount: 576000, date: '2024-02-08', status: 'matched', riskLevel: 'low', source: 'e-Way Bill' },
  { id: 'INV008', invoiceNo: 'INV-2024-008', supplierGSTIN: '27AABCU9603R1ZM', supplierName: 'Reliance Industries', buyerGSTIN: '36AABCM7891K1ZQ', buyerName: 'Matrix Corp', amount: 980000, taxAmount: 176400, date: '2024-02-10', status: 'missing', mismatchType: 'Missing in GSTR-1', riskLevel: 'critical', source: 'GSTR-2B' },
  { id: 'INV009', invoiceNo: 'INV-2024-009', supplierGSTIN: '29AADCB2230M1ZP', supplierName: 'Infosys Technologies', buyerGSTIN: '07AAACW8590R1ZU', buyerName: 'Wipro Limited', amount: 1560000, taxAmount: 280800, date: '2024-02-12', status: 'matched', riskLevel: 'low', source: 'GSTR-1' },
  { id: 'INV010', invoiceNo: 'INV-2024-010', supplierGSTIN: '24AADCS5765D1ZN', supplierName: 'Sun Pharma Labs', buyerGSTIN: '19AADCE4523R1ZL', buyerName: 'Eastern Traders', amount: 670000, taxAmount: 120600, date: '2024-02-15', status: 'mismatched', mismatchType: 'Tax Rate Discrepancy', riskLevel: 'medium', source: 'e-Invoice' },
];

export const graphNodes: GraphNode[] = [
  { id: 'T1', label: 'Reliance Ind.', type: 'taxpayer', x: 400, y: 200, risk: 12 },
  { id: 'T2', label: 'Infosys Tech', type: 'taxpayer', x: 200, y: 100, risk: 8 },
  { id: 'T3', label: 'Tata Consult.', type: 'taxpayer', x: 600, y: 100, risk: 15 },
  { id: 'T4', label: 'Wipro Ltd', type: 'taxpayer', x: 150, y: 300, risk: 45 },
  { id: 'T5', label: 'Sun Pharma', type: 'taxpayer', x: 650, y: 300, risk: 62 },
  { id: 'T6', label: 'Matrix Corp', type: 'taxpayer', x: 400, y: 400, risk: 78 },
  { id: 'I1', label: 'INV-001', type: 'invoice', x: 300, y: 150, risk: 5 },
  { id: 'I2', label: 'INV-002', type: 'invoice', x: 500, y: 150, risk: 70 },
  { id: 'I3', label: 'INV-003', type: 'invoice', x: 550, y: 350, risk: 90 },
  { id: 'R1', label: 'GSTR-1', type: 'return', x: 100, y: 200, risk: 10 },
  { id: 'R2', label: 'GSTR-2B', type: 'return', x: 700, y: 200, risk: 25 },
  { id: 'E1', label: 'EWB-4521', type: 'ewayBill', x: 300, y: 350, risk: 15 },
];

export const graphEdges: GraphEdge[] = [
  { source: 'T1', target: 'I1', label: 'issues', type: 'supplies' },
  { source: 'I1', target: 'T2', label: 'received by', type: 'supplies' },
  { source: 'T3', target: 'I2', label: 'issues', type: 'supplies' },
  { source: 'I2', target: 'T4', label: 'received by', type: 'supplies' },
  { source: 'T5', target: 'I3', label: 'issues', type: 'supplies' },
  { source: 'I3', target: 'T6', label: 'received by', type: 'supplies' },
  { source: 'T2', target: 'R1', label: 'files', type: 'files' },
  { source: 'T5', target: 'R2', label: 'files', type: 'files' },
  { source: 'T1', target: 'E1', label: 'generates', type: 'references' },
  { source: 'T4', target: 'T1', label: 'supplies to', type: 'supplies' },
  { source: 'T6', target: 'T3', label: 'claims ITC', type: 'claims' },
];

export const auditTrails: AuditTrail[] = [
  { id: 'AT001', timestamp: '2024-02-15T14:32:00', action: 'Mismatch Detected', entity: 'INV-2024-003', details: 'Invoice INV-2024-003 from Sun Pharma (24AADCS5765D1ZN) to Matrix Corp missing in GSTR-2B. Amount: ₹23,40,000. Tax at risk: ₹4,21,200.', severity: 'critical', chain: ['Sun Pharma → GSTR-1 Upload', 'Cross-ref GSTR-2B (Matrix Corp)', 'No matching entry found', 'ITC claim flagged as ineligible'] },
  { id: 'AT002', timestamp: '2024-02-15T14:28:00', action: 'Amount Variance', entity: 'INV-2024-002', details: 'Invoice amount mismatch between Tata Consultancy GSTR-1 (₹8,90,000) and Wipro GSTR-2B (₹8,50,000). Difference: ₹40,000.', severity: 'warning', chain: ['Tata Consultancy → GSTR-1 (₹8,90,000)', 'Wipro → GSTR-2B (₹8,50,000)', 'Variance: ₹40,000 (4.5%)', 'Manual review recommended'] },
  { id: 'AT003', timestamp: '2024-02-15T14:20:00', action: 'Duplicate Flagged', entity: 'INV-2024-005', details: 'Duplicate invoice detected: INV-2024-005 appears in both Jan and Feb GSTR-1 filing by Matrix Corp.', severity: 'error', chain: ['Matrix Corp → GSTR-1 (Jan 2024)', 'Matrix Corp → GSTR-1 (Feb 2024)', 'Same invoice number, same amount', 'Potential double ITC claim'] },
  { id: 'AT004', timestamp: '2024-02-15T14:15:00', action: 'Successful Match', entity: 'INV-2024-001', details: 'Invoice INV-2024-001 successfully matched across GSTR-1, GSTR-2B, and e-Invoice. All fields reconciled.', severity: 'info', chain: ['Reliance → GSTR-1 ✓', 'Infosys → GSTR-2B ✓', 'e-Invoice IRN validated ✓', 'ITC eligible: ₹2,25,000'] },
  { id: 'AT005', timestamp: '2024-02-15T14:10:00', action: 'GSTIN Anomaly', entity: 'INV-2024-006', details: 'Supplier GSTIN 19AADCE4523R1ZL (Eastern Traders) shows irregular filing pattern. 3 months gap in returns.', severity: 'critical', chain: ['Eastern Traders → Filing history check', 'Gap detected: Nov 2023 - Jan 2024', 'Vendor compliance score: 35/100', 'Counterparty ITC at risk: ₹77,400'] },
];

export const reconciliationStats = {
  totalInvoices: 14520,
  matched: 10890,
  mismatched: 2180,
  missing: 980,
  duplicates: 470,
  totalITCAtRisk: 892000000,
  totalTaxReconciled: 4560000000,
  averageComplianceScore: 72,
};
