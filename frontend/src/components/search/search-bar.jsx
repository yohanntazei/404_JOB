import { useState } from 'react';

const SearchBar = ({ onSearch, isLoading = false }) => {
    const [query, setQuery] = useState('');
    const [location, setLocation] = useState('');
    const [isHovered, setIsHovered] = useState(null);
    const [isFocused, setIsFocused] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch({ query: query.trim(), location: location.trim() });
    };

    // Styles
    const containerStyle = {
        zIndex: 100,
        display: 'flex',
        backgroundColor: '#ffffff',
        borderRadius: '31px',
        border: '1px solid #E5E5E5',
        height: '100%',
        overflow: 'visible',
        width: '100%',
        position: 'relative'
    };

    const sectionStyle = (id) => ({
        flex: 1,
        padding: '20px 24px',
        borderRight: 'none',
        borderRadius: '31px',
        backgroundColor: (isHovered === id || isFocused === id) ? '#F3F3F4' : 'transparent',
        transition: 'background-color 0.2s ease',
        cursor: 'pointer',
    });

    const labelStyle = {
        fontFamily: 'Inter, sans-serif',
        fontSize: '12px',
        fontWeight: '700',
        textTransform: 'uppercase',
        marginBottom: '4px',
        color: '#000000',
        display: 'block'
    };

    const inputStyle = (id) => ({
        width: '100%',
        border: 'none',
        outline: 'none',
        fontSize: '16px',
        color: '#606060',
        backgroundColor: 'transparent',
        boxShadow: isFocused === id ? '0 1px 0px #FF8C00' : 'none',
        transition: 'box-shadow 0.2s ease'
    });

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
        transition: 'all 0.2s ease',
    };

    return (
        <form
            id="SearchForm"
            role="search"
            className="resp-searchbar"
            style={containerStyle}
            onSubmit={handleSubmit}
        >
            {/* Job Section */}
            <div
                className="resp-searchbar-section"
                style={sectionStyle('job')}
                onMouseEnter={() => setIsHovered('job')}
                onMouseLeave={() => setIsHovered(null)}
                onClick={() => document.getElementById('search-query').focus()}
            >
                <label htmlFor="search-query" style={labelStyle}>Work</label>
                <input
                    id="search-query"
                    type="text"
                    placeholder="Job, Company..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={inputStyle('job')}
                    onFocus={() => setIsFocused('job')}
                    onBlur={() => setIsFocused(null)}
                />
            </div>

            {/* Where Section */}
            <div
                className="resp-searchbar-section"
                style={sectionStyle('where')}
                onMouseEnter={() => setIsHovered('where')}
                onMouseLeave={() => setIsHovered(null)}
                onClick={() => document.getElementById('search-location').focus()}
            >
                <label htmlFor="search-location" style={labelStyle}>Where</label>
                <input
                    id="search-location"
                    type="text"
                    placeholder="City, State..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={inputStyle('where')}
                    onFocus={() => setIsFocused('where')}
                    onBlur={() => setIsFocused(null)}
                />
            </div>

            {/* Button */}
            <div className="resp-searchbar-buttonwrap" style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box' }}>
                <button
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                    onFocus={e => {
                        e.currentTarget.style.transform = 'scale(1.02)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 140, 0, 0.4)';
                    }}
                    onBlur={e => {
                        e.currentTarget.style.transform = 'none';
                        e.currentTarget.style.boxShadow = 'none';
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