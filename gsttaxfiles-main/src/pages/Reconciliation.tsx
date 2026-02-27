import { useState } from 'react';
import { motion } from 'framer-motion';
import { invoices, type Invoice } from '@/data/mockData';
import { Search, Filter, ChevronDown } from 'lucide-react';

const statusConfig: Record<string, { bg: string; text: string }> = {
  matched: { bg: 'bg-success/15', text: 'text-success' },
  mismatched: { bg: 'bg-warning/15', text: 'text-warning' },
  missing: { bg: 'bg-destructive/15', text: 'text-destructive' },
  duplicate: { bg: 'bg-info/15', text: 'text-info' },
};

const riskConfig: Record<string, { bg: string; text: string }> = {
  low: { bg: 'bg-success/15', text: 'text-success' },
  medium: { bg: 'bg-warning/15', text: 'text-warning' },
  high: { bg: 'bg-destructive/15', text: 'text-destructive' },
  critical: { bg: 'bg-destructive/20', text: 'text-destructive' },
};

const Reconciliation = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = invoices.filter((inv) => {
    const matchSearch = inv.invoiceNo.toLowerCase().includes(search.toLowerCase()) ||
      inv.supplierName.toLowerCase().includes(search.toLowerCase()) ||
      inv.buyerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const formatCurrency = (n: number) => `₹${(n / 100000).toFixed(1)}L`;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reconciliation Engine</h1>
        <p className="text-muted-foreground text-sm">Invoice-to-tax-payment chain validation with mismatch classification</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoices, suppliers..."
            className="w-full pl-9 pr-4 py-2.5 rounded-md bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'matched', 'mismatched', 'missing', 'duplicate'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-md text-xs capitalize transition-colors ${
                statusFilter === s ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Invoice</th>
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Supplier</th>
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Buyer</th>
                <th className="text-right py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Amount</th>
                <th className="text-right py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Tax</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Source</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Status</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Risk</th>
                <th className="w-8"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => {
                const sc = statusConfig[inv.status];
                const rc = riskConfig[inv.riskLevel];
                const isExpanded = expanded === inv.id;
                return (
                  <>
                    <tr
                      key={inv.id}
                      onClick={() => setExpanded(isExpanded ? null : inv.id)}
                      className="border-b border-border/50 hover:bg-secondary/40 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-xs">{inv.invoiceNo}</td>
                      <td className="py-3 px-4">
                        <div className="text-xs">{inv.supplierName}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{inv.supplierGSTIN}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-xs">{inv.buyerName}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{inv.buyerGSTIN}</div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs">{formatCurrency(inv.amount)}</td>
                      <td className="py-3 px-4 text-right font-mono text-xs">{formatCurrency(inv.taxAmount)}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-[10px] px-2 py-1 rounded bg-secondary text-secondary-foreground">{inv.source}</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-[10px] px-2 py-1 rounded capitalize ${sc.bg} ${sc.text}`}>{inv.status}</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-[10px] px-2 py-1 rounded capitalize ${rc.bg} ${rc.text}`}>{inv.riskLevel}</span>
                      </td>
                      <td className="py-3 px-4">
                        <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={`${inv.id}-detail`}>
                        <td colSpan={9} className="bg-secondary/20 px-6 py-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                            <div>
                              <span className="text-muted-foreground">Date:</span>
                              <span className="ml-2 text-foreground">{inv.date}</span>
                            </div>
                            {inv.mismatchType && (
                              <div>
                                <span className="text-muted-foreground">Mismatch Type:</span>
                                <span className="ml-2 text-warning">{inv.mismatchType}</span>
                              </div>
                            )}
                            <div>
                              <span className="text-muted-foreground">Effective Tax Rate:</span>
                              <span className="ml-2 text-foreground">{((inv.taxAmount / inv.amount) * 100).toFixed(1)}%</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Reconciliation;
