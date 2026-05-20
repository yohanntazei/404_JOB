// src/components/dashboard/salary-chart.jsx

const SalaryChart = ({ data }) => {
    if (!data || data.length === 0)
        return <p style={{ color: 'var(--text-subtle)' }}>No data yet.</p>;
    const max = Math.max(...data.map(d => d.count));
    return (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '80px', marginTop: '8px' }}>
            {data.map((d, i) => (
                <div
                    key={i}
                    style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                >
                    <div
                        style={{
                            width: '100%',
                            height: `${(d.count / max) * 70}px`,
                            background: `linear-gradient(180deg, #FF8C00, #FF4500)`,
                            borderRadius: '4px 4px 0 0',
                            opacity: 0.7 + (d.count / max) * 0.3,
                            transition: 'height 0.6s ease',
                        }}
                    />
                    <span style={{ fontSize: '9px', color: 'var(--text-subtle)', whiteSpace: 'nowrap' }}>
                        {d.range}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default SalaryChart;