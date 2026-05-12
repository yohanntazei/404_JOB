// components/profile-modal.jsx
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';

const ProfileModal = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState('profile');

    const [skills, setSkills] = useState([]);
    const [jobPrefs, setJobPrefs] = useState([]);

    if (!isOpen) return null;

    const styles = {
        label: { display: 'block', marginBottom: '8px', color: '#94a3b8', fontSize: '14px', fontWeight: '500' },
        input: {
            width: '100%', padding: '12px', backgroundColor: '#1F1F1F', border: '1px solid rgba(51, 51, 51)',
            borderRadius: '8px', color: '#fff', fontSize: '15px', outline: 'none', marginBottom: '20px',
            boxSizing: 'border-box', fontFamily: 'Syne, sans-serif'
        },
        buttonPrimary: {
            padding: '10px 20px', backgroundColor: '#fff', color: '#000', border: 'none',
            borderRadius: '8px', fontWeight: '600', cursor: 'pointer', marginTop: '10px'
        }
    };

    const addTag = (list, setList, value) => {
        const trimmed = value.trim();
        if (trimmed && !list.includes(trimmed)) {
            setList([...list, trimmed]);
        }
    };

    const removeTag = (list, setList, indexToRemove) => {
        setList(list.filter((_, index) => index !== indexToRemove));
    };

    const renderContent = () => {

        switch (activeTab) {

            case 'profile':
                return (
                    <div style={{ animation: 'fadeIn 0.2s ease-out' }}>

                        <h2 style={{ color: '#fff', marginBottom: '24px' }}>
                            Profile
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

                            {/* Profile */}
                            <div>
                                <label style={styles.label}>First Name</label><input type="text" placeholder="First Name" style={styles.input} />
                            </div>
                            <div>
                                <label style={styles.label}>Last Name</label><input type="text" placeholder="Last Name" style={styles.input} />
                            </div>
                        </div>

                        <label style={styles.label}>Date of birth</label>
                        <input type="date" style={styles.input} />
                        <label style={styles.label}>Activity</label>

                        <select style={styles.input}>
                            <option value="student">Student</option>
                            <option value="graduated">Graduated</option>
                            <option value="in-work">In work</option>
                            <option value="unemployed">Looking for a Job</option>
                        </select>

                        <button style={styles.buttonPrimary}>Save</button>
                    </div>
                );

            case 'preferences':
                return (
                    <div style={{ animation: 'fadeIn 0.2s ease-out' }}>

                        <h2 style={{ color: '#fff', marginBottom: '24px' }}>
                            Preferences
                        </h2>

                        {/* Job preferences */}
                        <div style={{ marginBottom: '32px' }}>

                            <h3 style={{ color: '#fff', fontSize: '16px', marginBottom: '16px', borderBottom: '1px solid rgba(51, 51, 51)', paddingBottom: '8px' }}>
                                Job preferences
                            </h3>
                            <TagInput
                                tags={jobPrefs}
                                onAdd={(val) => addTag(jobPrefs, setJobPrefs, val)}
                                onRemove={(idx) => removeTag(jobPrefs, setJobPrefs, idx)}
                                placeholder="Add a job preference..."
                            />
                        </div>

                        {/* Skills */}
                        <div>
                            <h3 style={{ color: '#fff', fontSize: '16px', marginBottom: '16px', borderBottom: '1px solid rgba(51, 51, 51)', paddingBottom: '8px' }}>
                                Skills
                            </h3>
                            <TagInput
                                tags={skills}
                                onAdd={(val) => addTag(skills, setSkills, val)}
                                onRemove={(idx) => removeTag(skills, setSkills, idx)}
                                placeholder="Add a skill..."
                            />
                        </div>
                    </div>
                );

            case 'account':
                return (
                    <div style={{ animation: 'fadeIn 0.2s ease-out', display: 'flex', flexDirection: 'column', height: '100%' }}>
                        {/* Account */}
                        <h2 style={{ color: '#fff', marginBottom: '24px' }}>
                            Account
                        </h2>

                        <label style={styles.label}>Email Adress</label>
                        <input type="email" placeholder="idriss@404job.com" style={styles.input} />

                        <label style={styles.label}>Security</label>

                        <Link to="/reset-password">
                            <button style={{ ...styles.input, width: 'fit-content', backgroundColor: 'transparent', borderColor: '#FF8C00', color: '#FF8C00', cursor: 'pointer' }}>
                                Reset Password
                            </button>
                        </Link>

                        <div style={{ marginTop: 'auto', padding: '20px', borderTop: '1px solid rgba(239, 68, 68, 0.2)' }}>

                            <button style={{ padding: '10px 20px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', marginTop: '10px' }}>
                                Delete Account
                            </button>
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return createPortal(
        <div style={overlayStyle} onClick={onClose}>
            <div style={modalContainerStyle} onClick={(e) => e.stopPropagation()}>

                <div style={sidebarStyle}>
                    <h1 style={sidebarTitleStyle}>Settings</h1>

                    <SidebarItem label="Profil" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>} circle={<circle cx="12" cy="7" r="4"></circle>} />
                    <SidebarItem label="Preferences" active={activeTab === 'preferences'} onClick={() => setActiveTab('preferences')} icon={<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>} />
                    <SidebarItem label="Account" active={activeTab === 'account'} onClick={() => setActiveTab('account')} icon={<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>} circle={<circle cx="12" cy="12" r="3"></circle>} />

                    <button
                        onClick={onClose}
                        style={{ marginTop: 'auto', padding: '12px', background: 'transparent', border: '1px solid rgba(51, 51, 51)', color: '#fff', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}
                    >
                        Close
                    </button>

                </div>

                <div style={contentAreaStyle}>

                    <div style={innerContentStyle}>{renderContent()}</div>

                </div>
            </div>

            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>,
        document.getElementById('modal-root') || document.body
    );
};


const TagInput = ({ tags, onAdd, onRemove, placeholder }) => {
    const [val, setVal] = useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            onAdd(val);
            setVal('');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                {tags.map((tag, index) => (
                    <div key={index} style={tagStyle}>
                        {tag}
                        <span onClick={() => onRemove(index)} style={removeBtnStyle}>&times;</span>
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={val}
                onChange={(e) => setVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                style={tagInputStyle}
            />
        </div>
    );
};

// Styles
const tagStyle = {
    background: 'transparent', color: '#FF8C00', padding: '0.28rem 0.85rem', borderRadius: '9999px',
    fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #FF9F17'
};

const removeBtnStyle = {
    cursor: 'pointer', fontSize: '16px', fontWeight: '600', color: '#fff'
};

const tagInputStyle = {
    width: '100%', padding: '10px', backgroundColor: 'transparent', border: '1px dashed #444',
    borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none'
};

const overlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: '9999'
};

const modalContainerStyle = {
    width: '1100px', height: '750px', maxWidth: '95%', maxHeight: '90%', backgroundColor: '#1F1F1F', borderRadius: '20px', display: 'flex', overflow: 'hidden', fontFamily: "'Syne', sans-serif"
};

const sidebarStyle = {
    width: '300px', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px', borderRight: 'none'
};

const sidebarTitleStyle = {
    color: '#fff', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px', paddingLeft: '12px', opacity: '0.5'
};

const contentAreaStyle = {
    flexGrow: 1, padding: '12px'
};
const innerContentStyle = {
    width: '100%', height: '100%', backgroundColor: '#141414', borderRadius: '16px', padding: '40px', boxSizing: 'border-box', overflowY: 'auto'
};

const SidebarItem = ({ label, active, onClick, icon, circle }) => (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', cursor: 'pointer', backgroundColor: active ? '#000' : 'transparent', color: active ? '#fff' : '#94a3b8' }}>

        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}{circle}</svg>
        <span style={{ fontSize: '16px', fontWeight: active ? '600' : '500' }}>{label}</span>

    </div>
);

export default ProfileModal;