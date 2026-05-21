// components/search-offer-card.jsx
import { Link } from 'react-router-dom';

const stripMarkdown = (text) => {
    if (!text) return '';
    return text
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[#*_`>~]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
};



const OfferCard = ({ offer }) => {

    const {
        // Offer Proprieties
        id,
        title,
        company,
        publishedAt,
        description,
        salary,
        skills,
        location,
        contractType,
        remoteType,
        companyType,
        experience,
        companyLogo,
    } = offer;

    const cleanDescription = stripMarkdown(description);
    const descriptionPreview = cleanDescription
        ? cleanDescription.slice(0, 150) + (cleanDescription.length > 150 ? '...' : '')
        : '';

    return (
        <Link to={`/offer/${offer.id}`} style={{ textDecoration: 'none', color: 'inherit', width: '100%', }}>
            <div
                className="offer-card"
                style={cardStyle}>


                <div style={logoContainerStyle}>
                    {companyLogo ? (
                        <img
                            src={companyLogo}
                            alt={`${company} logo`}
                            style={logoStyle}
                        />
                    ) : (
                        <img
                            src="/404.png"
                            alt={`${company} logo`}
                            style={logoStyle}
                        />
                    )}
                </div>

                {/* Card Content */}
                <div style={contentStyle}>
                    <div className="offer-card-header" style={headerStyle}>
                        <h3 className="offer-card-title" style={titleStyle}>
                            {title}
                        </h3>
                        <span className="offer-card-date" style={dateStyle}>
                            {publishedAt}
                        </span>
                    </div>

                    <div className="offer-card-company" style={companyStyle}>
                        {company}
                    </div>

                    {descriptionPreview && (
                        <p className="offer-card-description" style={descriptionStyle}>
                            {descriptionPreview}
                        </p>
                    )}

                    <div className="offer-card-details" style={detailsStyle}>
                        {contractType && <span className="offer-card-contract" style={tagStyle}>{contractType}</span>}
                        {location && <span className="offer-card-location" style={locationTagStyle}>{location}</span>}
                        {remoteType && <span className="offer-card-remote" style={tagStyle}>{remoteType}</span>}
                        {companyType && <span className="offer-card-company-type" style={tagStyle}>{companyType}</span>}
                        {(experience !== undefined && experience !== null) && (
                            <span className="offer-card-experience" style={tagStyle}>{experience} years</span>
                        )}
                        {salary && <span className="offer-card-salary" style={tagStyle}>{salary}</span>}
                    </div>

                    {skills && skills.length > 0 && (
                        <div className="offer-card-skills" style={skillsStyle}>
                            {skills.map((skill, idx) => (
                                <span key={idx} style={skillTagStyle}>{skill}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div >
        </Link>
    );
};

// Styles
const cardStyle = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    background: '#fff',
    borderRadius: '31px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    border: '1px solid #eee',
    transition: 'box-shadow 0.2s ease',
    cursor: 'pointer',
    width: '100%',
    gap: '20px',
};

const logoContainerStyle = {
    flexShrink: 0,
    width: '80px',
    height: '80px',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const logoStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
};

const placeholderLogoStyle = {
    width: '100%',
    height: '100%',
    backgroundColor: '#eee',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const placeholderTextStyle = {
    fontSize: '1.8rem',
    fontWeight: 700,
    color: '#888',
};

const contentStyle = {
    flex: 1,
    minWidth: 0,
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '6px',
};

const titleStyle = {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#111',
    margin: 0,
};

const dateStyle = {
    fontSize: '0.8rem',
    color: '#666',
    whiteSpace: 'nowrap',
    marginLeft: '12px',
};

const companyStyle = {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#444',
    marginBottom: '12px',
};

const descriptionStyle = {
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: '1.4',
    marginBottom: '12px',
};

const detailsStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '8px',
};

const tagStyle = {
    background: 'transparent',
    border: '1px solid #FF9F17',
    color: '#FF8C00',
    padding: '0.28rem 0.85rem',
    borderRadius: '9999px',
    fontSize: '0.78rem',
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', transition: 'all 0.2s'
};

const skillsStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
};

const locationTagStyle = {
    background: 'transparent',
    border: '1px solid #38BDF8',
    color: '#0284C7',
    padding: '0.28rem 0.85rem',
    borderRadius: '9999px',
    fontSize: '0.78rem',
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', transition: 'all 0.2s'
};

const skillTagStyle = {
    background: 'transparent',
    border: '1px solid #BC77EC',
    color: '#7D3EE4',
    padding: '0.28rem 0.85rem',
    borderRadius: '9999px',
    fontSize: '0.78rem',
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', transition: 'all 0.2s'
};

export default OfferCard;