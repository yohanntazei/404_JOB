// src/components/admin/admin-stats.jsx
const AdminStats = ({ offers, users, stats }) => {
    const pendingCount = offers.filter(o => o.status === 'pending').length;
    const totalOffers = stats?.totalOffers ?? offers.length;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
            <div className="admin-card">
                <span className="card-label">Total Offers</span>
                <span className="card-value">{totalOffers}</span>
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
