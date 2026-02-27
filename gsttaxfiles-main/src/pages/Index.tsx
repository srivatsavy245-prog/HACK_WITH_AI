import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { reconciliationStats } from '@/data/mockData';

const statusData = [
  { name: 'Matched', value: reconciliationStats.matched, color: 'hsl(142, 60%, 45%)' },
  { name: 'Mismatched', value: reconciliationStats.mismatched, color: 'hsl(36, 95%, 55%)' },
  { name: 'Missing', value: reconciliationStats.missing, color: 'hsl(0, 72%, 51%)' },
  { name: 'Duplicates', value: reconciliationStats.duplicates, color: 'hsl(200, 80%, 55%)' },
];

const monthlyData = [
  { month: 'Sep', reconciled: 4200, flagged: 320 },
  { month: 'Oct', reconciled: 4800, flagged: 280 },
  { month: 'Nov', reconciled: 5100, flagged: 410 },
  { month: 'Dec', reconciled: 4600, flagged: 380 },
  { month: 'Jan', reconciled: 5400, flagged: 350 },
  { month: 'Feb', reconciled: 5800, flagged: 290 },
];

const riskTrend = [
  { day: 'Mon', risk: 42 }, { day: 'Tue', risk: 38 }, { day: 'Wed', risk: 55 },
  { day: 'Thu', risk: 48 }, { day: 'Fri', risk: 35 }, { day: 'Sat', risk: 30 }, { day: 'Sun', risk: 28 },
];

const stats = [
  { label: 'Total Invoices', value: '14,520', change: '+12.3%', up: true, icon: TrendingUp },
  { label: 'Match Rate', value: '75.0%', change: '+2.1%', up: true, icon: CheckCircle2 },
  { label: 'ITC at Risk', value: '₹89.2 Cr', change: '-5.4%', up: false, icon: AlertTriangle },
  { label: 'Mismatches', value: '2,180', change: '-8.2%', up: false, icon: XCircle },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

const Index = () => {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm">GST Reconciliation Overview</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <motion.div key={s.label} variants={item} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
              <s.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="stat-value text-foreground">{s.value}</div>
            <div className={`flex items-center gap-1 mt-2 text-xs ${s.up ? 'text-success' : 'text-destructive'}`}>
              {s.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {s.change} from last month
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Monthly reconciliation */}
        <motion.div variants={item} className="glass-card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4">Monthly Reconciliation</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'hsl(220,18%,12%)', border: '1px solid hsl(220,14%,18%)', borderRadius: 8, color: 'hsl(40,20%,92%)' }} />
              <Bar dataKey="reconciled" fill="hsl(142,60%,45%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="flagged" fill="hsl(36,95%,55%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Status distribution */}
        <motion.div variants={item} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Invoice Status</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" stroke="none">
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(220,18%,12%)', border: '1px solid hsl(220,14%,18%)', borderRadius: 8, color: 'hsl(40,20%,92%)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {statusData.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-muted-foreground">{s.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Risk trend */}
      <motion.div variants={item} className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-4">Risk Score Trend (7-day)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={riskTrend}>
            <defs>
              <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(36,95%,55%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(36,95%,55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Area type="monotone" dataKey="risk" stroke="hsl(36,95%,55%)" fill="url(#riskGrad)" strokeWidth={2} />
            <Tooltip contentStyle={{ background: 'hsl(220,18%,12%)', border: '1px solid hsl(220,14%,18%)', borderRadius: 8, color: 'hsl(40,20%,92%)' }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

export default Index;
