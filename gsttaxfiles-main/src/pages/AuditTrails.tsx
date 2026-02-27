import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auditTrails } from '@/data/mockData';
import { AlertCircle, AlertTriangle, Info, XOctagon, ChevronRight } from 'lucide-react';

const severityConfig = {
  info: { icon: Info, color: 'text-info', bg: 'bg-info/10', border: 'border-info/30' },
  warning: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/30' },
  error: { icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/30' },
  critical: { icon: XOctagon, color: 'text-destructive', bg: 'bg-destructive/15', border: 'border-destructive/40' },
};

const AuditTrails = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? auditTrails : auditTrails.filter((a) => a.severity === filter);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Audit Trails</h1>
        <p className="text-muted-foreground text-sm">Explainable audit trails for discrepancy root-cause analysis</p>
      </div>

      {/* Severity filters */}
      <div className="flex gap-2">
        {['all', 'critical', 'error', 'warning', 'info'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-2 rounded-md text-xs capitalize transition-colors ${
              filter === s ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Audit trail cards */}
      <div className="space-y-3">
        {filtered.map((trail) => {
          const config = severityConfig[trail.severity];
          const Icon = config.icon;
          const isExpanded = expanded === trail.id;

          return (
            <motion.div
              key={trail.id}
              layout
              className={`glass-card border ${config.border} overflow-hidden`}
            >
              <div
                onClick={() => setExpanded(isExpanded ? null : trail.id)}
                className="flex items-start gap-4 p-4 cursor-pointer hover:bg-secondary/30 transition-colors"
              >
                <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                  <Icon className={`w-4 h-4 ${config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold">{trail.action}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded capitalize ${config.bg} ${config.color}`}>{trail.severity}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{trail.details}</p>
                  <div className="flex items-center gap-4 mt-2 text-[10px] text-muted-foreground">
                    <span className="font-mono">{trail.entity}</span>
                    <span>{new Date(trail.timestamp).toLocaleString()}</span>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-2 border-t border-border/50">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Traversal Chain</h4>
                      <div className="relative pl-6">
                        {trail.chain.map((step, i) => (
                          <div key={i} className="relative pb-4 last:pb-0">
                            {/* Vertical line */}
                            {i < trail.chain.length - 1 && (
                              <div className="absolute left-[-16px] top-3 w-px h-full bg-border" />
                            )}
                            {/* Dot */}
                            <div className={`absolute left-[-20px] top-1.5 w-2 h-2 rounded-full ${
                              i === trail.chain.length - 1 ? config.color.replace('text-', 'bg-') : 'bg-muted-foreground'
                            }`} />
                            <p className="text-xs text-foreground">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AuditTrails;
