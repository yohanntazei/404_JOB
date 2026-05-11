// components/profile-modal.jsx
import { createPortal } from 'react-dom';

const ProfileModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return createPortal(
        // Backdrop
        <div
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9999,
            }}
            onClick={onClose} // Close the modal click outside
        >
            <div // Modal
                style={{
                    width: '800px',
                    height: '600px',
                    maxWidth: '90vw',
                    maxHeight: '90vh',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '24px',
                    overflow: 'auto',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Profile + Settings */}
                <h2>Profile</h2>
                {/* Settings */}
                <button onClick={onClose}>X</button>
            </div>
        </div>,
        document.getElementById('modal-root') || document.body
    );
};

export default ProfileModal;