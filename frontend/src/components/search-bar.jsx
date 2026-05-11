// components/search-bar.jsx
import React, { useState, useRef, useEffect } from 'react';

const SearchBar = ({ onSearch, isLoading = false }) => {
    const [query, setQuery] = useState('');      // Job
    const [location, setLocation] = useState(''); // Where
    const [isHovered, setIsHovered] = useState(null);

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch({ query: query.trim(), location: location.trim() });
    };

    // Styles
    const containerStyle = {
        zIndex: 100,
        display: 'flex',
        flexDirection: window.innerWidth > 640 ? 'row' : 'column',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #E5E5E5',
        height: '100%',
        overflow: 'visible',
        width: '100%',
        height: '100%',
        position: 'relative'
    };

    const sectionStyle = (id) => ({
        flex: 1,
        padding: '20px 24px',
        borderRight: 'none',
        borderRadius: '16px',
        borderBottom: window.innerWidth <= 640 ? '1px solid #F3F4F6' : 'none',
        backgroundColor: isHovered === id ? '#F3F3F4' : 'transparent',
        transition: 'background-color 0.2s ease',
        cursor: 'pointer',
    });

    const labelStyle = {
        fontFamily: 'Inter, sans-serif',
        fontSize: '12px',
        fontWeight: '700',
        textTransform: 'uppercase',
        marginBottom: '4px',
        color: '#000000'
    };

    const inputStyle = {
        width: '100%',
        border: 'none',
        outline: 'none',
        fontSize: '16px',
        color: '#606060',
        backgroundColor: 'transparent'
    };

    const buttonStyle = {
        backgroundColor: '#FF8C00',
        color: '#fff',
        border: 'none',
        borderRadius: '9999px',
        padding: '12px 24px',
        margin: 'auto 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: isLoading ? 'not-allowed' : 'pointer',
        height: '44px',
        opacity: isLoading ? 0.7 : 1,
        transition: 'opacity 0.2s'
    };

    return (
        // Form
        <form
            id="SearchForm"
            role="search"
            style={containerStyle}
            onSubmit={handleSubmit}
        >
            {/* Job Section */}
            <div
                style={sectionStyle('job')}
                onMouseEnter={() => setIsHovered('job')}
                onMouseLeave={() => setIsHovered(null)}
            >
                <label htmlFor="search-query" style={labelStyle}>Work</label>
                <input
                    id="search-query"
                    type="text"
                    placeholder="Job, Company..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={inputStyle}
                />
            </div>

            {/* Where Section */}
            <div
                style={sectionStyle('where')}
                onMouseEnter={() => setIsHovered('where')}
                onMouseLeave={() => setIsHovered(null)}
            >
                <label htmlFor="search-location" style={labelStyle}>Where</label>
                <input
                    id="search-location"
                    type="text"
                    placeholder="City, State..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={inputStyle}
                />
            </div>

            {/* Button */}
            <div style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box' }}>
                <button
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-0.5px)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'none';
                    }}
                    type="submit"
                    style={buttonStyle}
                    disabled={isLoading}
                    aria-label="Start Search"
                >
                    <span style={{ fontWeight: '600' }}>
                        {isLoading ? 'Search...' : 'Search'}
                    </span>
                </button>
            </div>
        </form>
    );
};

export default SearchBar;