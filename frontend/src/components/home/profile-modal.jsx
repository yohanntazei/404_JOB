// components/profile-modal.jsx
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api';

const PREFERENCES_KEY = 'jobAggregatorProfilePreferences';

const defaultPreferences = {
    skills: [],
    jobPrefs: [],
};

const readPreferences = () => {
    try {
        const stored = localStorage.getItem(PREFERENCES_KEY);
        return stored ? { ...defaultPreferences, ...JSON.parse(stored) } : defaultPreferences;
    } catch {
        return defaultPreferences;
    }
};

const getInitials = (user) => {
    const first = user?.firstName?.trim()?.[0] || user?.email?.trim()?.[0] || 'U';
    const last = user?.lastName?.trim()?.[0] || '';
    return `${first}${last}`.toUpperCase();
};

const buildProfileForm = (user) => ({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    birthDate: user?.birthDate ? user.birthDate.slice(0, 10) : '',
});

const buildAccountForm = (user) => ({
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    deletePassword: '',
});

const ProfileModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const { user, updateUser, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [profileForm, setProfileForm] = useState(() => buildProfileForm(user));
    const [accountForm, setAccountForm] = useState(() => buildAccountForm(user));
    const [skills, setSkills] = useState(() => readPreferences().skills);
    const [jobPrefs, setJobPrefs] = useState(() => readPreferences().jobPrefs);
    const [status, setStatus] = useState({ type: null, message: null });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ skills, jobPrefs }));
    }, [isOpen, skills, jobPrefs]);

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
            borderRadius: '8px', fontWeight: '600', cursor: saving ? 'wait' : 'pointer', marginTop: '10px'
        },
        buttonSecondary: {
            padding: '10px 20px', backgroundColor: 'transparent', color: '#FF8C00', border: '1px solid #FF8C00',
            borderRadius: '8px', fontWeight: '600', cursor: saving ? 'wait' : 'pointer', marginTop: '10px'
        },
    };

    const showStatus = (type, message) => {
        setStatus({ type, message });
    };

    const updateProfileField = (field, value) => {
        setProfileForm((current) => ({ ...current, [field]: value }));
    };

    const updateAccountField = (field, value) => {
        setAccountForm((current) => ({ ...current, [field]: value }));
    };

    const syncUser = (nextUser) => {
        updateUser(nextUser);
        setProfileForm({
            firstName: nextUser.firstName || '',
            lastName: nextUser.lastName || '',
            birthDate: nextUser.birthDate ? nextUser.birthDate.slice(0, 10) : '',
        });
        setAccountForm((current) => ({ ...current, email: nextUser.email || '' }));
    };

    const saveProfile = async (event) => {
        event.preventDefault();
        setSaving(true);
        showStatus(null, null);

        try {
            const response = await authApi.updateProfile({
                email: accountForm.email,
                firstName: profileForm.firstName,
                lastName: profileForm.lastName,
                birthDate: profileForm.birthDate,
            });

            syncUser(response.user);
            showStatus('success', 'Profile updated.');
        } catch (error) {
            showStatus('error', error.message);
        } finally {
            setSaving(false);
        }
    };

    const saveEmail = async (event) => {
        event.preventDefault();
        setSaving(true);
        showStatus(null, null);

        try {
            const response = await authApi.updateProfile({
                email: accountForm.email,
                firstName: profileForm.firstName,
                lastName: profileForm.lastName,
                birthDate: profileForm.birthDate,
            });

            syncUser(response.user);
            showStatus('success', 'Email updated.');
        } catch (error) {
            showStatus('error', error.message);
        } finally {
            setSaving(false);
        }
    };

    const updatePassword = async (event) => {
        event.preventDefault();
        setSaving(true);
        showStatus(null, null);

        try {
            await authApi.updatePassword({
                currentPassword: accountForm.currentPassword,
                newPassword: accountForm.newPassword,
            });

            updateAccountField('currentPassword', '');
            updateAccountField('newPassword', '');
            showStatus('success', 'Password updated. Please log in again on your next session.');
        } catch (error) {
            showStatus('error', error.message);
        } finally {
            setSaving(false);
        }
    };

    const deleteAccount = async () => {
        if (!window.confirm('This will permanently delete your account. Continue?')) return;

        setSaving(true);
        showStatus(null, null);

        try {
            await authApi.deleteAccount({ password: accountForm.deletePassword });
            logout();
            onClose();
            navigate('/');
        } catch (error) {
            showStatus('error', error.message);
            setSaving(false);
        }
    };

    const addTag = (list, setList, value) => {
        const trimmed = value.trim();
        if (trimmed && !list.includes(trimmed)) {
            setList([...list, trimmed]);
            showStatus('success', 'Preferences saved locally.');
        }
    };

    const removeTag = (list, setList, indexToRemove) => {
        setList(list.filter((_, index) => index !== indexToRemove));
        showStatus('success', 'Preferences saved locally.');
    };

    const statusNode = status.message ? (
        <p style={{
            color: status.type === 'error' ? '#f87171' : '#86efac',
            fontSize: '14px',
            margin: '0 0 18px',
        }}>
            {status.message}
        </p>
    ) : null;

    const renderContent = () => {
        switch (activeTab) {
            case 'profile':
                return (
                    <form onSubmit={saveProfile} style={{ animation: 'fadeIn 0.2s ease-out' }}>
                        <ProfileHeader user={user} />
                        {statusNode}

                        <h2 style={{ color: '#fff', marginBottom: '24px' }}>Profile</h2>
                        <div className="resp-profile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div>
                                <label style={styles.label}>First Name</label>
                                <input type="text" value={profileForm.firstName} onChange={(event) => updateProfileField('firstName', event.target.value)} placeholder="First Name" style={styles.input} />
                            </div>
                            <div>
                                <label style={styles.label}>Last Name</label>
                                <input type="text" value={profileForm.lastName} onChange={(event) => updateProfileField('lastName', event.target.value)} placeholder="Last Name" style={styles.input} />
                            </div>
                        </div>

                        <label style={styles.label}>Date of birth</label>
                        <input type="date" value={profileForm.birthDate} onChange={(event) => updateProfileField('birthDate', event.target.value)} style={styles.input} />

                        <button type="submit" disabled={saving} style={styles.buttonPrimary}>Save profile</button>
                    </form>
                );

            case 'preferences':
                return (
                    <div style={{ animation: 'fadeIn 0.2s ease-out' }}>
                        <ProfileHeader user={user} />
                        {statusNode}

                        <h2 style={{ color: '#fff', marginBottom: '24px' }}>Preferences</h2>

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
                    <div style={{ animation: 'fadeIn 0.2s ease-out', display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
                        <ProfileHeader user={user} />
                        {statusNode}

                        <h2 style={{ color: '#fff', marginBottom: '24px' }}>Account</h2>

                        <form onSubmit={saveEmail}>
                            <label style={styles.label}>Email Address</label>
                            <input type="email" value={accountForm.email} onChange={(event) => updateAccountField('email', event.target.value)} placeholder="you@404job.com" style={styles.input} />
                            <button type="submit" disabled={saving} style={styles.buttonPrimary}>Save email</button>
                        </form>

                        <form onSubmit={updatePassword} style={{ marginTop: '32px' }}>
                            <h3 style={{ color: '#fff', fontSize: '16px', marginBottom: '16px', borderBottom: '1px solid rgba(51, 51, 51)', paddingBottom: '8px' }}>
                                Security
                            </h3>
                            <label style={styles.label}>Current password</label>
                            <input type="password" value={accountForm.currentPassword} onChange={(event) => updateAccountField('currentPassword', event.target.value)} placeholder="Current password" style={styles.input} />

                            <label style={styles.label}>New password</label>
                            <input type="password" value={accountForm.newPassword} onChange={(event) => updateAccountField('newPassword', event.target.value)} placeholder="At least 8 characters" style={styles.input} />

                            <button type="submit" disabled={saving} style={styles.buttonSecondary}>Update password</button>
                        </form>

                        <div style={{ marginTop: 'auto', paddingTop: '28px', borderTop: '1px solid rgba(239, 68, 68, 0.2)' }}>
                            <label style={styles.label}>Confirm password before deleting</label>
                            <input type="password" value={accountForm.deletePassword} onChange={(event) => updateAccountField('deletePassword', event.target.value)} placeholder="Password" style={styles.input} />

                            <button type="button" disabled={saving || !accountForm.deletePassword} onClick={deleteAccount} style={{ padding: '10px 20px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: saving || !accountForm.deletePassword ? 'not-allowed' : 'pointer', marginTop: '10px', opacity: saving || !accountForm.deletePassword ? 0.6 : 1 }}>
                                Delete Account
                            </button>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return createPortal(
        <div style={overlayStyle} onClick={onClose}>
            <div className="resp-modal-container" style={modalContainerStyle} onClick={(e) => e.stopPropagation()}>
                <div className="resp-modal-sidebar" style={sidebarStyle}>
                    <h1 className="resp-sidebar-title" style={sidebarTitleStyle}>Settings</h1>

                    <div className="resp-sidebar-items" style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <SidebarItem label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>} circle={<circle cx="12" cy="7" r="4"></circle>} />
                        <SidebarItem label="Preferences" active={activeTab === 'preferences'} onClick={() => setActiveTab('preferences')} icon={<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>} />
                        <SidebarItem label="Account" active={activeTab === 'account'} onClick={() => setActiveTab('account')} icon={<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>} circle={<circle cx="12" cy="12" r="3"></circle>} />
                    </div>

                    <button
                        className="resp-sidebar-close"
                        onClick={onClose}
                        style={{ marginTop: 'auto', padding: '12px', background: 'transparent', border: '1px solid rgba(51, 51, 51)', color: '#fff', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}
                    >
                        Close
                    </button>
                </div>

                <div className="resp-modal-content" style={contentAreaStyle}>
                    <div className="resp-modal-inner" style={innerContentStyle}>{renderContent()}</div>
                </div>
            </div>

            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>,
        document.getElementById('modal-root') || document.body
    );
};

const ProfileHeader = ({ user }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '28px' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: '#FF8C00', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
            {getInitials(user)}
        </div>
        <div>
            <p style={{ margin: 0, color: '#fff', fontWeight: 700 }}>
                {[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.email || 'User profile'}
            </p>
            <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '13px' }}>{user?.email}</p>
        </div>
    </div>
);

const TagInput = ({ tags, onAdd, onRemove, placeholder }) => {
    const [val, setVal] = useState('');

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            onAdd(val);
            setVal('');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                {tags.map((tag, index) => (
                    <div key={tag} style={tagStyle}>
                        {tag}
                        <button type="button" onClick={() => onRemove(index)} style={removeBtnStyle} aria-label={`Remove ${tag}`}>&times;</button>
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={val}
                onChange={(event) => setVal(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                style={tagInputStyle}
            />
        </div>
    );
};

const tagStyle = {
    background: 'transparent', color: '#FF8C00', padding: '0.28rem 0.85rem', borderRadius: '9999px',
    fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #FF9F17'
};

const removeBtnStyle = {
    cursor: 'pointer', fontSize: '16px', fontWeight: '600', color: '#fff', background: 'transparent',
    border: 'none', padding: 0, lineHeight: 1
};

const tagInputStyle = {
    width: '100%', padding: '10px', backgroundColor: 'transparent', border: '1px dashed #444',
    borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none'
};

const overlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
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
    <button type="button" onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', cursor: 'pointer', backgroundColor: active ? '#000' : 'transparent', color: active ? '#fff' : '#94a3b8', border: 'none', fontFamily: 'inherit', textAlign: 'left' }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}{circle}</svg>
        <span style={{ fontSize: '16px', fontWeight: active ? '600' : '500' }}>{label}</span>
    </button>
);

export default ProfileModal;
