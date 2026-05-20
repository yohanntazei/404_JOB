// src/components/dashboard/card-label.jsx
const CardLabel = ({ children }) => (
    <div
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: 'var(--text-subtle)',
            textTransform: 'uppercase',
            marginBottom: '16px',
        }}
    >
        {children}
    </div>
);

export default CardLabel;