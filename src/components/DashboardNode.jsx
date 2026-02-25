import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const BARS = [
    { label: 'Mon', height: 65 },
    { label: 'Tue', height: 85 },
    { label: 'Wed', height: 45 },
    { label: 'Thu', height: 90 },
    { label: 'Fri', height: 70 },
    { label: 'Sat', height: 55 },
    { label: 'Sun', height: 80 },
];

const METRICS = [
    { value: '99.9%', label: 'Uptime' },
    { value: '42ms', label: 'Latency' },
    { value: '1.2K', label: 'Deploys' },
];

export default function DashboardNode() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <div className="node-card dashboard-node" ref={ref}>
            <span className="node-label">Deploy / AWS / Vercel</span>

            <div className="dashboard-metrics">
                {METRICS.map((m) => (
                    <div className="metric-card" key={m.label}>
                        <div className="metric-value">{m.value}</div>
                        <div className="metric-label">{m.label}</div>
                    </div>
                ))}
            </div>

            <div className="dashboard-chart">
                {BARS.map((bar, i) => (
                    <div className="chart-bar-wrapper" key={bar.label}>
                        <motion.div
                            className="chart-bar"
                            initial={{ height: 0 }}
                            animate={isInView ? { height: `${bar.height}%` } : { height: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: i * 0.1,
                                ease: 'easeOut',
                            }}
                        />
                        <span className="chart-bar-label">{bar.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
