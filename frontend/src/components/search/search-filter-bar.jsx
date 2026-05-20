import { useState, useEffect } from 'react';

const CONTRACT_TYPES = ['Permanent contract', 'Fixed term', 'Internship', 'Apprenticeship', 'Spontaneous Applications'];
const REMOTE_TYPES = ['Hybrid Teleworking', '100% Teleworking', 'No Teleworking'];
const COMPANY_TYPES = ['Startup', 'Service Company', 'Software Editor', 'Product Company', 'Consulting Company', 'Web/Mobile Agency'];

const initialFilters = {
    contractTypes: [],
    remoteTypes: [],
    salaryMin: 0,
    experienceMin: 0,
    experienceMax: 10,
    companyTypes: [],
};

const FilterModal = ({ isOpen, onClose, onApply }) => {
    const [localFilters, setLocalFilters] = useState(initialFilters);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleCheckboxGroup = (field, value, checked) => {
        setLocalFilters(prev => ({
            ...prev,
            [field]: checked
                ? [...prev[field], value]
                : prev[field].filter(v => v !== value)
        }));
    };

    const handleNumberChange = (field, value) => {
        setLocalFilters(prev => ({ ...prev, [field]: Number(value) }));
    };

    const handleApply = () => {
        onApply(localFilters);
        onClose();
    };

    const handleReset = () => {
        setLocalFilters({ ...initialFilters });
    };

    const filterGroupStyle = { display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem', color: '#000' };
    const labelStyle = { fontSize: '0.9rem', fontWeight: 600, color: '#000' };
    const checkboxStyle = { display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 'normal', color: '#000' };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>

                <button className="modal-close-x" onClick={onClose}>✕</button>
                <div className="modal-title">Filters</div>

                <div className="modal-body">

                    {/*  Contract type */}
                    <div style={filterGroupStyle}>
                        <div style={labelStyle}>Contract type</div>
                        {CONTRACT_TYPES.map(type => (
                            <label key={type} style={checkboxStyle}>
                                <input
                                    type="checkbox"
                                    checked={localFilters.contractTypes.includes(type)}
                                    onChange={(e) => handleCheckboxGroup('contractTypes', type, e.target.checked)}
                                />
                                {type}
                            </label>
                        ))}
                    </div>

                    {/* Remote work */}
                    <div style={filterGroupStyle}>
                        <div style={labelStyle}>Remote Work</div>
                        {REMOTE_TYPES.map(type => (
                            <label key={type} style={checkboxStyle}>
                                <input
                                    type="checkbox"
                                    checked={localFilters.remoteTypes.includes(type)}
                                    onChange={(e) => handleCheckboxGroup('remoteTypes', type, e.target.checked)}
                                />
                                {type}
                            </label>
                        ))}
                    </div>

                    {/* Minimum Salary */}
                    <div style={filterGroupStyle}>
                        <div style={labelStyle}>Minimum Salary : {localFilters.salaryMin} K€</div>
                        <input
                            type="range" min={0} max={150} step={1}
                            value={localFilters.salaryMin}
                            onChange={(e) => handleNumberChange('salaryMin', e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    {/*  Experience */}
                    <div style={filterGroupStyle}>
                        <div style={labelStyle}>Experience: {localFilters.experienceMin} - {localFilters.experienceMax} years</div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.2rem' }}>
                            <div style={{ flex: 1 }}>
                                <span style={{ fontSize: '0.8rem', color: '#666' }}>Min</span>
                                <input
                                    type="range" min={0} max={localFilters.experienceMax}
                                    value={localFilters.experienceMin}
                                    onChange={(e) => handleNumberChange('experienceMin', e.target.value)}
                                    style={{ width: '100%' }}
                                />
                            </div>
                            <div style={{ flex: 1 }}>
                                <span style={{ fontSize: '0.8rem', color: '#666' }}>Max</span>
                                <input
                                    type="range" min={localFilters.experienceMin} max={20}
                                    value={localFilters.experienceMax}
                                    onChange={(e) => handleNumberChange('experienceMax', e.target.value)}
                                    style={{ width: '100%' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Company type */}
                    <div style={filterGroupStyle}>
                        <div style={labelStyle}>Company type</div>
                        {COMPANY_TYPES.map(type => (
                            <label key={type} style={checkboxStyle}>
                                <input
                                    type="checkbox"
                                    checked={localFilters.companyTypes.includes(type)}
                                    onChange={(e) => handleCheckboxGroup('companyTypes', type, e.target.checked)}
                                />
                                {type}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
                    <button onClick={handleReset} style={{
                        flex: 1, padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '12px',
                        cursor: 'pointer', fontWeight: 600, background: '#fff', color: '#374151'
                    }}>
                        Reset
                    </button>
                    <button onClick={handleApply} style={{
                        flex: 1, padding: '0.75rem', border: 'none', borderRadius: '12px',
                        cursor: 'pointer', fontWeight: 600, background: '#FF8C00', color: '#fff'
                    }}>
                        Apply Filters
                    </button>
                </div>

            </div>
        </div>
    );
};

export default FilterModal;