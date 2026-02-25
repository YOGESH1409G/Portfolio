export default function DatabaseNode() {
    return (
        <div className="node-card database-node">
            <span className="node-label">Databases</span>

            <div className="db-table-label">
                <span className="db-table-dot" />
                developer_profile
            </div>

            <div className="db-schema-block">
                <span className="db-bracket">{'{'}</span>
                <div className="db-nested">
                    <div><span className="db-key">"_id"</span>: <span className="db-type">ObjectId</span>,</div>
                    <div><span className="db-key">"name"</span>: <span className="db-value">"Yogesh Gupta"</span>,</div>
                    <div><span className="db-key">"role"</span>: <span className="db-value">"Full-Stack Developer"</span>,</div>
                    <div>
                        <span className="db-key">"skills"</span>: <span className="db-bracket">[</span>
                        <div className="db-nested">
                            <div><span className="db-value">"React.js"</span>,</div>
                            <div><span className="db-value">"Node.js"</span>,</div>
                            <div><span className="db-value">"MongoDB"</span>,</div>
                            <div><span className="db-value">"MySQL"</span></div>
                        </div>
                        <span className="db-bracket">]</span>,
                    </div>
                    <div>
                        <span className="db-key">"meta"</span>: <span className="db-bracket">{'{'}</span>
                        <div className="db-nested">
                            <div><span className="db-key">"projects"</span>: <span className="db-type">6+</span>,</div>
                            <div><span className="db-key">"cgpa"</span>: <span className="db-value">"7.54/10"</span></div>
                        </div>
                        <span className="db-bracket">{'}'}</span>
                    </div>
                </div>
                <span className="db-bracket">{'}'}</span>
            </div>
        </div>
    );
}
