const STEPS = [
    { icon: '📡', label: 'Fetch API', sub: 'GET /api/data', cls: 'fetch', tooltip: 'RESTful API integration with axios & fetch' },
    { icon: '⚙️', label: 'Process Data', sub: 'Transform & validate', cls: 'process', tooltip: 'Node.js middleware for data transformation' },
    { icon: '💾', label: 'Save to DB', sub: 'PostgreSQL / MongoDB', cls: 'save', tooltip: 'Database ORM with Prisma & Mongoose' },
];

export default function PipelineNode({ onStepHover, onStepLeave }) {
    return (
        <div className="node-card pipeline-node">
            <span className="node-label">Node.js / Backend</span>
            {STEPS.map((step, i) => (
                <div key={step.label}>
                    <div
                        className="pipeline-step"
                        onMouseEnter={(e) => onStepHover?.(step.tooltip, e)}
                        onMouseLeave={() => onStepLeave?.()}
                    >
                        <div className={`pipeline-step-icon ${step.cls}`}>{step.icon}</div>
                        <div>
                            <div className="pipeline-step-text">{step.label}</div>
                            <div className="pipeline-step-sub">{step.sub}</div>
                        </div>
                    </div>
                    {i < STEPS.length - 1 && (
                        <div className="pipeline-arrow">▼</div>
                    )}
                </div>
            ))}
        </div>
    );
}
