// src/components/admin/admin-stats.jsx
const AdminStats = ({ offers, users }) => {
    const pendingCount = offers.filter(o => o.status === 'pending').length;
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
            <div className="admin-card">
                <span className="card-label">Total Offers</span>
                <span className="card-value">{offers.length}</span>
            </div>
            <div className="admin-card">
                <span className="card-label">Pending Offers</span>
                <span className="card-value">{pendingCount}</span>
            </div>
            <div className="admin-card">
                <span className="card-label">Users Registered</span>
                <span className="card-value">{users.length}</span>
            </div>
        </div>
    );
};

export default AdminStats;