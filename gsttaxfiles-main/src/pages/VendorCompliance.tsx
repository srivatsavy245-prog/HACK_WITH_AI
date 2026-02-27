import { motion } from 'framer-motion';
import { taxpayers } from '@/data/mockData';
import { CheckCircle2, XCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const getComplianceLevel = (score: number) => {
  if (score >= 80) return { label: 'Compliant', icon: CheckCircle2, color: 'text-success', bg: 'bg-success/15' };
  if (score >= 60) return { label: 'At Risk', icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/15' };
  return { label: 'Non-Compliant', icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/15' };
};

const predictions = [
  { vendor: 'Matrix Corp', current: 42, predicted: 35, trend: 'declining', action: 'Suspend ITC claims; request compliance audit' },
  { vendor: 'Eastern Traders', current: 35, predicted: 28, trend: 'declining', action: 'Blacklist vendor; flag all pending ITC' },
  { vendor: 'Sun Pharma Labs', current: 58, predicted: 52, trend: 'declining', action: 'Monitor closely; verify next 3 filings' },
  { vendor: 'Southern Steel', current: 65, predicted: 70, trend: 'improving', action: 'Continue monitoring; reassess in 30 days' },
  { vendor: 'Wipro Limited', current: 72, predicted: 78, trend: 'improving', action: 'Standard monitoring' },
];

const complianceChart = taxpayers.map((t) => ({
  name: t.name.split(' ')[0],
  compliance: t.complianceScore,
  risk: t.riskScore,
}));

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

const VendorCompliance = () => {
  const compliant = taxpayers.filter((t) => t.complianceScore >= 80).length;
  const atRisk = taxpayers.filter((t) => t.complianceScore >= 60 && t.complianceScore < 80).length;
  const nonCompliant = taxpayers.filter((t) => t.complianceScore < 60).length;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Vendor Compliance</h1>
        <p className="text-muted-foreground text-sm">Predictive vendor compliance risk model & scoring</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div variants={item} className="glass-card p-5">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Compliant</span>
          </div>
          <div className="stat-value text-success">{compliant}</div>
        </motion.div>
        <motion.div variants={item} className="glass-card p-5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">At Risk</span>
          </div>
          <div className="stat-value text-warning">{atRisk}</div>
        </motion.div>
        <motion.div variants={item} className="glass-card p-5">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="w-4 h-4 text-destructive" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Non-Compliant</span>
          </div>
          <div className="stat-value text-destructive">{nonCompliant}</div>
        </motion.div>
      </div>

      {/* Chart */}
      <motion.div variants={item} className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-4">Compliance vs Risk Score</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={complianceChart}>
            <XAxis dataKey="name" tick={{ fill: 'hsl(220,10%,50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: 'hsl(220,18%,12%)', border: '1px solid hsl(220,14%,18%)', borderRadius: 8, color: 'hsl(40,20%,92%)' }} />
            <Bar dataKey="compliance" fill="hsl(142,60%,45%)" radius={[4, 4, 0, 0]} name="Compliance" />
            <Bar dataKey="risk" fill="hsl(0,72%,51%)" radius={[4, 4, 0, 0]} name="Risk" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Predictive model */}
      <motion.div variants={item} className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold">Predictive Risk Model</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Vendor</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Current Score</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Predicted (30d)</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Trend</th>
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((p) => (
                <tr key={p.vendor} className="border-b border-border/50 hover:bg-secondary/40 transition-colors">
                  <td className="py-3 px-4 text-xs font-medium">{p.vendor}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs font-mono ${p.current >= 60 ? 'text-warning' : 'text-destructive'}`}>{p.current}%</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs font-mono ${p.predicted >= 60 ? 'text-warning' : 'text-destructive'}`}>{p.predicted}%</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-[10px] px-2 py-1 rounded capitalize ${
                      p.trend === 'improving' ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'
                    }`}>
                      {p.trend}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-muted-foreground">{p.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Vendor cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {taxpayers.slice(0, 8).map((t) => {
          const level = getComplianceLevel(t.complianceScore);
          const LevelIcon = level.icon;
          return (
            <motion.div key={t.id} variants={item} className="glass-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold truncate pr-2">{t.name}</span>
                <LevelIcon className={`w-4 h-4 shrink-0 ${level.color}`} />
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                    <span>Compliance</span>
                    <span className={level.color}>{t.complianceScore}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        t.complianceScore >= 80 ? 'bg-success' : t.complianceScore >= 60 ? 'bg-warning' : 'bg-destructive'
                      }`}
                      style={{ width: `${t.complianceScore}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>{t.state}</span>
                  <span className={`${level.bg} ${level.color} px-1.5 py-0.5 rounded`}>{level.label}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default VendorCompliance;
