import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Trash2, Upload, Save, FileSpreadsheet, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface InvoiceEntry {
  id: string;
  invoiceNo: string;
  supplierGSTIN: string;
  supplierName: string;
  buyerGSTIN: string;
  buyerName: string;
  amount: string;
  taxAmount: string;
  date: string;
  source: string;
}

const emptyEntry = (): InvoiceEntry => ({
  id: crypto.randomUUID(),
  invoiceNo: '',
  supplierGSTIN: '',
  supplierName: '',
  buyerGSTIN: '',
  buyerName: '',
  amount: '',
  taxAmount: '',
  date: '',
  source: 'GSTR-1',
});

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

const DataEntry = () => {
  const [entries, setEntries] = useState<InvoiceEntry[]>([emptyEntry()]);
  const [savedCount, setSavedCount] = useState(0);

  const addRow = () => setEntries([...entries, emptyEntry()]);

  const removeRow = (id: string) => {
    if (entries.length === 1) return;
    setEntries(entries.filter((e) => e.id !== id));
  };

  const updateField = (id: string, field: keyof InvoiceEntry, value: string) => {
    setEntries(entries.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const handleSave = () => {
    const valid = entries.filter((e) => e.invoiceNo && e.supplierGSTIN && e.buyerGSTIN && e.amount);
    if (valid.length === 0) {
      toast.error('Please fill in at least one complete row');
      return;
    }
    setSavedCount((c) => c + valid.length);
    toast.success(`${valid.length} invoice(s) saved successfully`);
    setEntries([emptyEntry()]);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const lines = text.split('\n').filter((l) => l.trim());
      if (lines.length < 2) {
        toast.error('CSV file is empty or has no data rows');
        return;
      }
      const newEntries: InvoiceEntry[] = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map((c) => c.trim());
        if (cols.length >= 6) {
          newEntries.push({
            id: crypto.randomUUID(),
            invoiceNo: cols[0] || '',
            supplierGSTIN: cols[1] || '',
            supplierName: cols[2] || '',
            buyerGSTIN: cols[3] || '',
            buyerName: cols[4] || '',
            amount: cols[5] || '',
            taxAmount: cols[6] || '',
            date: cols[7] || '',
            source: cols[8] || 'GSTR-1',
          });
        }
      }
      if (newEntries.length > 0) {
        setEntries(newEntries);
        toast.success(`${newEntries.length} rows imported from CSV`);
      } else {
        toast.error('No valid rows found in CSV');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const inputClass =
    'w-full bg-muted/50 border border-border rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-colors';

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Data Entry</h1>
          <p className="text-muted-foreground text-sm">Add invoices manually or import from CSV</p>
        </div>
        <div className="flex items-center gap-3">
          {savedCount > 0 && (
            <span className="flex items-center gap-1.5 text-xs text-success">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {savedCount} saved
            </span>
          )}
          <label className="flex items-center gap-2 px-4 py-2 rounded-md bg-secondary text-secondary-foreground text-sm cursor-pointer hover:bg-secondary/80 transition-colors">
            <Upload className="w-4 h-4" />
            Import CSV
            <input type="file" accept=".csv" className="hidden" onChange={handleCSVUpload} />
          </label>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Save className="w-4 h-4" />
            Save All
          </button>
        </div>
      </div>

      {/* CSV template hint */}
      <motion.div variants={item} className="glass-card p-4 flex items-center gap-3">
        <FileSpreadsheet className="w-5 h-5 text-primary shrink-0" />
        <div className="text-xs text-muted-foreground">
          <span className="text-foreground font-medium">CSV Format:</span>{' '}
          InvoiceNo, SupplierGSTIN, SupplierName, BuyerGSTIN, BuyerName, Amount, TaxAmount, Date (YYYY-MM-DD), Source (GSTR-1/GSTR-2B/GSTR-3B)
        </div>
      </motion.div>

      {/* Entry rows */}
      <motion.div variants={item} className="space-y-3">
        {entries.map((entry, idx) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-card p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-muted-foreground">Row {idx + 1}</span>
              <button
                onClick={() => removeRow(entry.id)}
                disabled={entries.length === 1}
                className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors disabled:opacity-30"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Invoice No</label>
                <input className={inputClass} placeholder="INV-2024-XXX" value={entry.invoiceNo} onChange={(e) => updateField(entry.id, 'invoiceNo', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Supplier GSTIN</label>
                <input className={inputClass} placeholder="27AABCU9603R1ZM" value={entry.supplierGSTIN} onChange={(e) => updateField(entry.id, 'supplierGSTIN', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Supplier Name</label>
                <input className={inputClass} placeholder="Company Name" value={entry.supplierName} onChange={(e) => updateField(entry.id, 'supplierName', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Buyer GSTIN</label>
                <input className={inputClass} placeholder="29AADCB2230M1ZP" value={entry.buyerGSTIN} onChange={(e) => updateField(entry.id, 'buyerGSTIN', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Buyer Name</label>
                <input className={inputClass} placeholder="Company Name" value={entry.buyerName} onChange={(e) => updateField(entry.id, 'buyerName', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Amount (₹)</label>
                <input className={inputClass} type="number" placeholder="0.00" value={entry.amount} onChange={(e) => updateField(entry.id, 'amount', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Tax Amount (₹)</label>
                <input className={inputClass} type="number" placeholder="0.00" value={entry.taxAmount} onChange={(e) => updateField(entry.id, 'taxAmount', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Date</label>
                <input className={inputClass} type="date" value={entry.date} onChange={(e) => updateField(entry.id, 'date', e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">Source</label>
                <select
                  className={inputClass}
                  value={entry.source}
                  onChange={(e) => updateField(entry.id, 'source', e.target.value)}
                >
                  <option value="GSTR-1">GSTR-1</option>
                  <option value="GSTR-2B">GSTR-2B</option>
                  <option value="GSTR-3B">GSTR-3B</option>
                  <option value="e-Invoice">e-Invoice</option>
                  <option value="e-Way Bill">e-Way Bill</option>
                </select>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        variants={item}
        onClick={addRow}
        className="w-full py-3 border border-dashed border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors flex items-center justify-center gap-2"
      >
        <PlusCircle className="w-4 h-4" />
        Add Another Row
      </motion.button>
    </motion.div>
  );
};

export default DataEntry;
