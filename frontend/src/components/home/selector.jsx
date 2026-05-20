import { useState } from 'react';
import { Link } from 'react-router-dom';

const HomeSelector = ({ onTabChange, initialTab = 'Software' }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const tabs = [
        { id: 'Software', label: 'Software' },
        { id: 'Data', label: 'Data' },
        { id: 'Cybersecurity', label: 'Cybersecurity' },
        { id: 'Cloud', label: 'Cloud' },
        { id: 'AI', label: 'AI' }
    ];

    const handleClick = (tabId) => {
        setActiveTab(tabId);
        if (onTabChange) onTabChange(tabId);
    };

    return (
        <div
            className="resp-selector"
            style={{
                display: 'flex', maxWidth: '100%', padding: '0 24px', overflowX: 'scroll', scrollbarWidth: 'none', boxSizing: 'border-box'
            }}
        >
            <div
                className="resp-selector-inner"
                style={{
                    position: 'relative', display: 'flex', flexGrow: 1, gap: '24px', alignItems: 'center', justifyContent: 'center', padding: '8px 20px', background: 'var(--background-selector)', border: '1px solid var(--border-subtle)', borderRadius: '31px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', boxSizing: 'border-box'
                }}
            >
                {tabs.map(tab => (
                    <div
                        key={tab.id}
                        style={{
                            position: 'relative', display: 'flex', alignItems: 'center', height: '46px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', lineHeight: '160%', textAlign: 'right', letterSpacing: '.2px', boxSizing: 'border-box', cursor: 'pointer'
                        }}
                        onClick={() => handleClick(tab.id)}
                    >
                        <Link
                            to={`#${tab.id}`}
                            style={{
                                color: activeTab === tab.id ? 'var(--text)' : 'var(--text-subtle)', zIndex: 1, cursor: 'pointer', transition: 'color .3s ease, background .2s', textDecoration: 'none', boxSizing: 'border-box', padding: '8px 12px', borderRadius: '40px', background: activeTab === tab.id ? 'rgba(153, 153, 153, 0.12)' : 'transparent', borderBottom: activeTab === tab.id ? '2px solid var(--border-subtle)' : '2px solid transparent'
                            }}
                            onClick={(e) => { e.preventDefault(); handleClick(tab.id); }}
                            onMouseEnter={(e) => { if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--text)'; }}
                            onMouseLeave={(e) => { if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--text-subtle)'; }}
                        >
                            {tab.label}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeSelector;