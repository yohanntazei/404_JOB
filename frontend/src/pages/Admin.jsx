import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import './admin.css';
import AdminStats from '../components/admin/admin-stats';
import OfferTable from '../components/admin/offer-table';
import UserTable from '../components/admin/user-table';
import OfferModal from '../components/admin/offer-modal';
import { adminApi, normalizeOffer, offersApi } from '../services/api';

// For test purpose
const INITIAL_OFFERS = [
    { id: 'off_9281', title: 'Fullstack Developer React/Node', company: 'DataX', location: 'Paris', salary: '45-55k€', source: 'WeLoveDevs', status: 'pending', date: '2026-05-18', desc: 'Nous recherchons un développeur capable de propulser notre architecture front-end et back-end vers de nouveaux sommets...' },
    { id: 'off_1042', title: 'Data Analyst Junior', company: 'XYZ Corp', location: 'Lyon', salary: '38-42k€', source: 'WeLoveDevs', status: 'approved', date: '2026-05-17', desc: 'Au sein de l\'équipe Data, vous analyserez les métriques clés de performance de notre produit grand public.' },
    { id: 'off_3391', title: 'DevOps Architect', company: 'CloudScale', location: 'Remote', salary: '65-75k€', source: 'WeLoveDevs', status: 'rejected', date: '2026-05-15', desc: 'Gestion d\'infrastructures Kubernetes complexes à haute disponibilité. Expérience AWS exigée.' },
];

const INITIAL_USERS = [
    { id: 'usr_001', name: 'Yohann F', email: 'yohann.f@epitech.eu', role: 'ADMIN', lastLogin: '2026-05-19 11:24' },
    { id: 'usr_002', name: 'Lucas Martin', email: 'lucas.martin@epitech.eu', role: 'USER', lastLogin: '2026-05-18 18:42' },
    { id: 'usr_003', name: 'Emma Watson', email: 'emma.watson@epitech.eu', role: 'USER', lastLogin: '2026-05-19 09:15' },
    { id: 'usr_004', name: 'Nathan Schneider', email: 'nathan.schneider@epitech.eu', role: 'USER', lastLogin: '2026-05-14 10:02' },
];
// For test purpose


const Admin = () => {
    const [activeTab, setActiveTab] = useState('offers');
    const [offers, setOffers] = useState(INITIAL_OFFERS);
    const [users, setUsers] = useState(INITIAL_USERS);
    const [stats, setStats] = useState(null);
    const [error, setError] = useState(null);
    const [selectedOffer, setSelectedOffer] = useState(null);
    const [isSyncing, setIsSyncing] = useState(false);

    const mapAdminOffer = (offer) => {
        const normalized = normalizeOffer(offer);

        return {
            ...normalized,
            status: 'approved',
            date: normalized.publishedAt,
            desc: normalized.description,
        };
    };

    const refreshAdminData = async () => {
        setError(null);
        const [offersResult, statsResult, usersResult] = await Promise.all([
            offersApi.list({ limit: 100 }),
            adminApi.stats(),
            adminApi.listUsers(),
        ]);

        setOffers((offersResult.data || []).map(mapAdminOffer));
        setStats(statsResult.data || statsResult);
        setUsers((usersResult.data || []).map(u => ({
            ...u,
            name: u.email.split('@')[0],
            lastLogin: u.createdAt ? u.createdAt.slice(0, 16).replace('T', ' ') : '—',
        })));
    };

    useEffect(() => {
        refreshAdminData().catch((error) => {
            setError(error.message);
        });
    }, []);

    const handleManualTrigger = async () => {
        setIsSyncing(true);
        try {
            await adminApi.ingestWeLoveDevs();
            await refreshAdminData();
            alert('Sync successful.');
        } catch (error) {
            alert(error.message || 'Error during sync.');
        } finally {
            setIsSyncing(false);
        }
    };

    const handleUpdateOfferStatus = (id, newStatus) => {
        setOffers(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    };

    const handleToggleUserRole = async (id) => {
        const user = users.find(u => u.id === id);
        if (!user) return;
        const newRole = user.role === 'admin' ? 'user' : 'admin';
        try {
            await adminApi.updateUserRole(id, newRole);
            await refreshAdminData();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="admin-page-root">
            <Helmet>
                <title>Admin</title>
                <meta name="description" content="Admin Panel" />
            </Helmet>
            <main className="admin-wrapper" style={{ display: "flex", minHeight: "100vh", paddingTop: "0px" }}>
                <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>
                    <div className="admin-layout-container" style={{ flex: 1 }}>

                        {/* Top */}
                        <header className="admin-header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div>
                                    <h1 className="admin-title">Admin</h1>
                                    <p className="admin-subtitle">System Control & Moderation Tools</p>
                                </div>
                            </div>

                            <button className="btn-sync-trigger" onClick={handleManualTrigger} disabled={isSyncing}>
                                {isSyncing ? 'Injesting API...' : 'Refresh offers'}
                            </button>
                        </header>

                        {/* STATS */}
                        {error && (
                            <p style={{ color: '#EF4444', marginBottom: '20px' }}>
                                {error}
                            </p>
                        )}

                        <AdminStats offers={offers} users={users} stats={stats} />

                        {/* Sections */}
                        <nav className="admin-tabs-nav">
                            <button className={`tab-btn ${activeTab === 'offers' ? 'active' : ''}`} onClick={() => setActiveTab('offers')}>
                                Offers ({offers.length})
                            </button>
                            <button className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                                Users ({users.length})
                            </button>
                        </nav>

                        {/* Table */}
                        <main style={{ marginBottom: '60px' }}>
                            {activeTab === 'offers' ? (
                                <OfferTable offers={offers} onUpdateStatus={handleUpdateOfferStatus} onViewOffer={setSelectedOffer} />
                            ) : (
                                <UserTable users={users} onToggleRole={handleToggleUserRole} />
                            )}
                        </main>

                    </div>

                    {/* Modal */}
                    <OfferModal offer={selectedOffer} onClose={() => setSelectedOffer(null)} />


                </div>
            </main>
        </div>
    );
};

export default Admin;
