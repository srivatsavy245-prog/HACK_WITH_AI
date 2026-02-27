import { motion } from 'framer-motion';
import { taxpayers } from '@/data/mockData';
import { Shield, AlertTriangle, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

const riskDistribution = [
  { range: '0-20', count: 2 },
  { range: '20-40', count: 1 },
  { range: '40-60', count: 2 },
  { range: '60-80', count: 2 },
  { range: '80-100', count: 1 },
];

const getRiskColor = (score: number) => {
  if (score <= 30) return 'text-success';
  if (score <= 60) return 'text-warning';
  return 'text-destructive';
};

const getRiskBg = (score: number) => {
  if (score <= 30) return 'bg-success';
  if (score <= 60) return 'bg-warning';
  return 'bg-destructive';
};

const ITCRisk = () => {
  const sorted = [...taxpayers].sort((a, b) => b.riskScore - a.riskScore);
  const highRisk = sorted.filter((t) => t.riskScore > 60);
  const totalITCAtRisk = highRisk.reduce((s, t) => s + t.totalITC, 0);

  const radarData = [
    { subject: 'Filing Gaps', A: 78 },
    { subject: 'Amount Variance', A: 55 },
    { subject: 'GSTIN Anomaly', A: 42 },
    { subject: 'Duplicate Claims', A: 65 },
    { subject: 'Missing Invoices', A: 88 },
    { subject: 'Late Filing', A: 35 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">ITC Risk Dashboard</h1>
        <p className="text-muted-foreground text-sm">Input Tax Credit risk assessment and vendor compliance scoring</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 glow-border">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-destructive" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">High Risk Vendors</span>
          </div>
          <div className="stat-value text-destructive">{highRisk.length}</div>
          <p className="text-xs text-muted-foreground mt-1">of {taxpayers.length} total entities</p>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Total ITC at Risk</span>
          </div>
          <div className="stat-value text-warning">₹{(totalITCAtRisk / 10000000).toFixed(1)} Cr</div>
          <p className="text-xs text-muted-foreground mt-1">across high-risk vendors</p>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingDown className="w-4 h-4 text-info" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Avg Compliance</span>
          </div>
          <div className="stat-value text-info">{Math.round(taxpayers.reduce((s, t) => s + t.complianceScore, 0) / taxpayers.length)}%</div>
          <p className="text-xs text-muted-foreground mt-1">across all entities</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Risk distribution */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Risk Score Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={riskDistribution}>
              <XAxis dataKey="range" tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(220,10%,50%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'hsl(220,18%,12%)', border: '1px solid hsl(220,14%,18%)', borderRadius: 8, color: 'hsl(40,20%,92%)' }} />
              <Bar dataKey="count" fill="hsl(36,95%,55%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk radar */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Risk Factor Analysis</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(220,14%,20%)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(220,10%,50%)', fontSize: 9 }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar dataKey="A" stroke="hsl(36,95%,55%)" fill="hsl(36,95%,55%)" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Entity risk table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold">Entity Risk Ranking</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Entity</th>
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">GSTIN</th>
                <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">State</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Risk Score</th>
                <th className="text-center py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Compliance</th>
                <th className="text-right py-3 px-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">ITC Claimed</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((t) => (
                <tr key={t.id} className="border-b border-border/50 hover:bg-secondary/40 transition-colors">
                  <td className="py-3 px-4 text-xs font-medium">{t.name}</td>
                  <td className="py-3 px-4 font-mono text-[10px] text-muted-foreground">{t.gstin}</td>
                  <td className="py-3 px-4 text-xs">{t.state}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className={`h-full rounded-full ${getRiskBg(t.riskScore)}`} style={{ width: `${t.riskScore}%` }} />
                      </div>
                      <span className={`text-xs font-mono ${getRiskColor(t.riskScore)}`}>{t.riskScore}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs font-mono ${t.complianceScore >= 80 ? 'text-success' : t.complianceScore >= 60 ? 'text-warning' : 'text-destructive'}`}>
                      {t.complianceScore}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs">₹{(t.totalITC / 10000000).toFixed(1)} Cr</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default ITCRisk;
