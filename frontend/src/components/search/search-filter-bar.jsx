// components/search-filter-bar.jsx
import { useState } from 'react';

// Filters options
const CONTRACT_TYPES = ['Permanent contract', 'Fixed term', 'Internship', 'Apprenticeship', 'Spontaneous Applications'];
const REMOTE_TYPES = ['Hybrid Teleworking', '100% Teleworking', 'No Teleworking'];
const COMPANY_TYPES = ['Startup', 'Service Company', 'Software Editor', 'Product Company', 'Consulting Company', 'Web/Mobile Agency'];

// For reset
const initialFilters = {
    contractTypes: [],
    remoteTypes: [],
    salaryMin: 0,
    experienceMin: 0,
    experienceMax: 10,
    companyTypes: [],
};

// Main component
const FilterBar = ({ onApply }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [localFilters, setLocalFilters] = useState(initialFilters);


    // Handlers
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
        setIsExpanded(false);
    };

    const handleReset = () => {
        setLocalFilters({ ...initialFilters });
    };

    const handleToggle = () => {
        if (isExpanded) {
            handleApply();
        } else {
            setIsExpanded(true);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleToggle();
        }
    };
    // Styles
    const wrapperStyle = {
        display: 'flex',
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flexFlow: 'column',
        zIndex: 50,
        fontSize: '1rem',
        fontWeight: 550,
        lineHeight: 1.1,
        color: "#000",
        boxSizing: 'border-box'
    };

    const barStyle = {
        display: 'flex',
        position: 'fixed',
        inset: 'auto auto 1.25rem',
        padding: '1.75rem',
        flexFlow: 'column',
        borderRadius: '2.5rem',
        maxWidth: '31rem',
        width: '100%',
        boxSizing: 'border-box',
        transition: 'box-shadow 0.28s ease, background 0.28s ease',
        background: isExpanded ? 'white' : 'transparent',
        boxShadow: isExpanded ? '0 -4px 40px 0 #0d0d0d26' : 'none',
    };

    const duplicateStyle = {
        display: 'block',
        position: 'relative',
        overflow: 'hidden',
        height: isExpanded ? 'auto' : '0px',
        transition: 'height 280ms ease',
        boxSizing: 'border-box',
    };

    const filterListContainerStyle = {
        display: 'flex',
        flexFlow: 'column',
        marginBottom: '1.75em',
        rowGap: '.5rem',
        columnGap: '.5rem',
        boxSizing: 'border-box',
        opacity: isExpanded ? 1 : 0,
        transition: 'opacity .2s',
    };

    const filterGroupStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.3rem',
    };

    const labelStyle = {
        fontSize: '0.85rem',
        fontWeight: 600,
        marginBottom: '0.2rem',
    };

    const checkboxStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    };

    const sliderStyle = {
        width: '100%',
        margin: '0.5rem 0',
    };


    return (
        // Fixed bottom bar
        <div className="fixed-bottom-bar-wrapper" style={wrapperStyle}>
            <div className={`fixed-bottom-bar ${isExpanded ? 'is-on' : ''}`} style={barStyle}>
                <div className="list-bottom-bar-duplicate" style={duplicateStyle}>
                    <div className="paddind-dd" style={filterListContainerStyle}>
                        <div className="list-bottom-bar" style={{ display: 'flex', flexDirection: 'column', rowGap: '1.5rem' }}>

                            {/* 1. Contrat type (checkboxes) */}
                            <div style={filterGroupStyle}>
                                <div style={labelStyle}>Contract type</div>
                                {CONTRACT_TYPES.map(type => (
                                    <label id="contract types" key={type} style={checkboxStyle}>
                                        <input
                                            id="contract types"
                                            type="checkbox"
                                            checked={localFilters.contractTypes.includes(type)}
                                            onChange={(e) => handleCheckboxGroup('contractTypes', type, e.target.checked)}
                                        />
                                        {type}
                                    </label>
                                ))}
                            </div>

                            {/* 2. Remote work (checkboxes) */}
                            <div style={filterGroupStyle}>
                                <div style={labelStyle}>Remote Work</div>
                                {REMOTE_TYPES.map(type => (
                                    <label id="remote work" key={type} style={checkboxStyle}>
                                        <input
                                            id="remote work"
                                            type="checkbox"
                                            checked={localFilters.remoteTypes.includes(type)}
                                            onChange={(e) => handleCheckboxGroup('remoteTypes', type, e.target.checked)}
                                        />
                                        {type}
                                    </label>
                                ))}
                            </div>

                            {/* 3. Minimum Salary (slider) */}
                            <div style={filterGroupStyle}>
                                <div style={labelStyle}>Minimum Salary : {localFilters.salaryMin} K€</div>
                                <label htmlFor="minimum salary"></label>
                                <input
                                    id="minimum salary"
                                    type="range"
                                    min={0}
                                    max={150}
                                    step={1}
                                    value={localFilters.salaryMin}
                                    onChange={(e) => handleNumberChange('salaryMin', e.target.value)}
                                    style={sliderStyle}
                                />
                            </div>

                            {/* 4. Experience (range slider) */}
                            <div style={filterGroupStyle}>
                                <div style={labelStyle}>
                                    Experience : {localFilters.experienceMin} - {localFilters.experienceMax} years
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div>
                                        <span>Min</span>
                                        <label htmlFor="minimum experience slider"></label>
                                        <input
                                            id="minimum experience slider"
                                            type="range"
                                            min={0}
                                            max={localFilters.experienceMax}
                                            value={localFilters.experienceMin}
                                            onChange={(e) => handleNumberChange('experienceMin', e.target.value)}
                                            style={sliderStyle}
                                        />
                                    </div>
                                    <div>
                                        <span>Max</span>
                                        <label htmlFor="maximum experience slider"></label>
                                        <input
                                            id="maximum experience slider"
                                            type="range"
                                            min={localFilters.experienceMin}
                                            max={20}
                                            value={localFilters.experienceMax}
                                            onChange={(e) => handleNumberChange('experienceMax', e.target.value)}
                                            style={sliderStyle}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* 5. Company type (checkboxes) */}
                            <div style={filterGroupStyle}>
                                <div style={labelStyle}>Company type</div>
                                {COMPANY_TYPES.map(type => (
                                    <label id="company types" key={type} style={checkboxStyle}>
                                        <input
                                            id="company types"
                                            type="checkbox"
                                            checked={localFilters.companyTypes.includes(type)}
                                            onChange={(e) => handleCheckboxGroup('companyTypes', type, e.target.checked)}
                                        />
                                        {type}
                                    </label>
                                ))}
                            </div>

                            {/* Boutons Apply / Reset */}
                            <div style={{
                                display: 'flex',
                                gap: '0.5rem',
                                width: '100%',
                                minWidth: 0
                            }}>
                                {/* Reset */}
                                <button
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-0.5px)';
                                        e.currentTarget.style.boxShadow = '0 0 8px rgba(128,128,128,0.9)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'none';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    onClick={handleReset}
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem',
                                        border: 'none',
                                        borderRadius: '1rem',
                                        cursor: 'pointer',
                                        fontWeight: 600,
                                        background: '#000',
                                        color: '#fff',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    Reset
                                </button>
                                {/* Apply */}
                                <button
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-0.5px)';
                                        e.currentTarget.style.boxShadow = '0 0 8px rgba(255,140,0,0.9)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'none';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    onClick={handleApply}
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem',
                                        border: 'none',
                                        borderRadius: '1rem',
                                        cursor: 'pointer',
                                        fontWeight: 600,
                                        background: '#FF8C00',
                                        color: '#fff',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    Apply Filters
                                </button>

                            </div>

                        </div>
                    </div>
                </div>

                {/* Filters/Close button */}
                <div
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-0.8px)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'none';
                    }}
                    className="wrapper-bottom-bar"
                    style={{
                        display: 'flex',
                        minHeight: '3rem',
                        alignItems: 'stretch',
                        justifyContent: 'center',
                        boxSizing: 'border-box'
                    }}
                >
                    <div
                        className="bar-dd-wrapper"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            flex: 1,
                            borderRadius: '1.13rem',
                            boxShadow: '0 4px 40px 0 #0d0d0d26',
                            backgroundColor: 'white',
                            height: 'auto',
                            maxWidth: '100%',
                            boxSizing: 'border-box'
                        }}
                    >
                        <div
                            className="menu-bottom-bar"
                            style={{ width: '100%', overflow: 'hidden', boxSizing: 'border-box' }}
                        >
                            <div
                                role="button"
                                className="bar_dropdown-toggle"
                                onClick={handleToggle}
                                onKeyDown={handleKeyDown}
                                role="button"
                                tabIndex={0}
                                aria-expanded={isExpanded}
                                style={{
                                    display: 'flex',
                                    padding: '.75rem',
                                    alignItems: 'center',
                                    columnGap: '.5rem',
                                    cursor: 'pointer',
                                    userSelect: 'none',
                                    boxSizing: 'border-box',
                                    WebkitAppearance: 'button'
                                }}
                            >
                                {/* Icon */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '.13rem', boxSizing: 'border-box' }}>
                                    <img
                                        width={20}
                                        src="https://cdn.prod.website-files.com/6978e36042df070e3bba9b16/697c9591de0e7fa59e6dd7a2_Frame%20421733.png"
                                        alt=""
                                        style={{ height: '.31rem' }}
                                    />
                                    <img
                                        width={20}
                                        src="https://cdn.prod.website-files.com/6978e36042df070e3bba9b16/697c9591de0e7fa59e6dd7a2_Frame%20421733.png"
                                        alt=""
                                        style={{ height: '.31rem' }}
                                    />
                                </div>
                                <div style={{ width: '86%', textAlign: 'center', boxSizing: 'border-box' }}>
                                    <div
                                        style={{ lineHeight: 1.09, fontWeight: 600, letterSpacing: '-0.01rem', boxSizing: 'border-box' }}>
                                        {isExpanded ? 'CLOSE' : 'FILTERS'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default FilterBar;