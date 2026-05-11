// components/date-range-dropdown.jsx
import React, { useState, useRef, useEffect } from 'react';

const DATE_OPTIONS = [
    {
        label: 'TODAY', getRange: () => {
            const now = new Date();
            const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const end = new Date(start);
            end.setDate(start.getDate() + 1);
            return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
        }
    },
    {
        label: 'THIS WEEK', getRange: () => {
            const now = new Date();
            const day = now.getDay();
            const monday = new Date(now);
            monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
            const start = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate());
            const end = new Date(start);
            end.setDate(start.getDate() + 7);
            return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
        }
    },
    {
        label: 'LAST WEEK', getRange: () => {
            const now = new Date();
            const day = now.getDay();
            const lastMonday = new Date(now);
            lastMonday.setDate(now.getDate() - (day === 0 ? 6 : day - 1) - 7);
            const start = new Date(lastMonday.getFullYear(), lastMonday.getMonth(), lastMonday.getDate());
            const end = new Date(start);
            end.setDate(start.getDate() + 7);
            return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
        }
    },
    {
        label: 'LAST 90 DAYS', getRange: () => {
            const now = new Date();
            const start = new Date(now);
            start.setDate(now.getDate() - 90);
            const end = new Date(now);
            return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
        }
    },
    {
        label: 'ALL TIME', getRange: () => ({
            start: '2000-01-01',
            end: new Date().toISOString().slice(0, 10)
        })
    },
];

const DateRangeDropdown = ({ onSelect, selectedLabel }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleOptionClick = (option) => {
        const range = option.getRange();
        onSelect({ label: option.label, range });
        setIsOpen(false);
    };

    // Close the dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
            {/* Button */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: '16px',
                    letterSpacing: '-0.2px',
                    userSelect: 'none',
                    padding: '4px 0',
                }}
            >
                <span>{selectedLabel || 'Sort by date'}</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 20V4M7 4L3 8M7 4L11 8M17 4V20M17 20L13 16M17 20L21 16" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            {/* Dropdown */}
            {isOpen && (
                <div style={dropdownMenuStyle}>
                    {DATE_OPTIONS.map((opt) => (
                        <div
                            key={opt.label}
                            onClick={() => handleOptionClick(opt)}
                            style={{
                                ...dropdownItemStyle,
                                fontWeight: selectedLabel === opt.label ? 700 : 400,
                                color: selectedLabel === opt.label ? '#FF8C00' : 'var(--text)',
                            }}
                        >
                            {opt.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Styles
const dropdownMenuStyle = {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '8px',
    background: 'var(--bg)',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    padding: '8px 0',
    zIndex: 23,
    minWidth: '190px',
    border: '1px solid var(--border)',
};

const dropdownItemStyle = {
    padding: '10px 16px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background 0.15s',
};

export default DateRangeDropdown;