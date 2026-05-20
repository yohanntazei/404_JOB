// src/components/admin/offer-table.jsx
const OfferTable = ({ offers, onUpdateStatus, onViewOffer }) => (
    <div className="sql-grid-container" style={{ overflowX: 'auto' }}>
        <div className="sql-grid-header">
            <span>SELECT id, title, company, source, status, date FROM offers_table;</span>
        </div>
        <table className="sql-table responsive-offer-table">
            <thead>
                <tr>
                    <th className="col-id">id</th>
                    <th>Job</th>
                    <th className="col-source">source</th>
                    <th className="col-status">status</th>
                    <th className="col-date">date</th>
                    <th className="col-actions" style={{ textAlign: 'right' }}>actions</th>
                </tr>
            </thead>
            <tbody>
                {offers.map(offer => (
                    <tr key={offer.id}>
                        <td className="monospace col-id">{offer.id}</td>
                        <td className="col-job">
                            <div style={{ fontWeight: '600' }}>{offer.title}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                                {offer.company} — {offer.location}
                            </div>
                        </td>
                        <td className="col-source">
                            <span className="source-tag">{offer.source}</span>
                        </td>
                        <td className="col-status">
                            <span className={`status-badge ${offer.status}`}>
                                {offer.status.toUpperCase()}
                            </span>
                        </td>
                        <td className="monospace col-date">{offer.date}</td>
                        <td className="col-actions" style={{ textAlign: 'right' }}>
                            <div className="actions-cell">
                                <button
                                    className="btn-action-view"
                                    onClick={() => onViewOffer(offer)}
                                >
                                    View
                                </button>
                                {offer.status !== 'approved' && (
                                    <button
                                        className="btn-action-approve"
                                        onClick={() => onUpdateStatus(offer.id, 'approved')}
                                    >
                                        Approve
                                    </button>
                                )}
                                {offer.status !== 'rejected' && (
                                    <button
                                        className="btn-action-reject"
                                        onClick={() => onUpdateStatus(offer.id, 'rejected')}
                                    >
                                        Reject
                                    </button>
                                )}
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default OfferTable;