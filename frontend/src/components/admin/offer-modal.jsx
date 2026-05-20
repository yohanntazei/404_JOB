// src/components/admin/offer-modal.jsx
const OfferModal = ({ offer, onClose }) => {
    if (!offer) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <div>
                        <span className={`status-badge ${offer.status}`}>{offer.status}</span>
                        <h2 className="modal-title">{offer.title}</h2>
                        <h4 className="modal-subtitle">{offer.company} — {offer.location} ({offer.salary})</h4>
                    </div>
                </div>
                <div className="modal-body">
                    <h5>Offer description :</h5>
                    <p>{offer.desc}</p>
                </div>
                <div className="modal-footer monospace">
                    <span>ID: {offer.id}</span> / <span>Source: {offer.source}</span> / <span>Date: {offer.date}</span>
                </div>
            </div>
        </div>
    );
};

export default OfferModal;