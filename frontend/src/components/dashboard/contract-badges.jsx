// src/components/dashboard/contract-badges.jsx

const ContractBadges = ({ data, total }) => {
    if (!data || data.length === 0)
        return <p style={{ color: 'var(--text-subtle)' }}>No data yet.</p>;
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
            {data.map(c => {
                const pct = total ? Math.round((c.count / total) * 100) : 0;
                return (
                    <div key={c.type}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>{c.type}</span>
                            <span style={{ fontSize: '12px', color: c.color, fontWeight: 600 }}>{pct}%</span>
                        </div>
                        <div
                            style={{
                                height: '4px',
                                background: 'rgba(255,255,255,0.06)',
                                borderRadius: '99px',
                                overflow: 'hidden',
                            }}
                        >
                            <div
                                style={{
                                    width: `${pct}%`,
                                    height: '100%',
                                    background: c.color,
                                    borderRadius: '99px',
                                    transition: 'width 0.8s ease',
                                }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ContractBadges;