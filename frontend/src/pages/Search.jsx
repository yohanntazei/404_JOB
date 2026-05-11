import React, { useEffect, useState, useCallback } from 'react';
import Footer from '../components/footer';
import SearchBar from '../components/search-bar';
import FilterBar from '../components/search-filter-bar';
import OfferCard from '../components/search-offer-card';
import DateRangeDropdown from '../components/date-range-dropdown';

// For test purpose
const ALL_OFFERS = [
  {
    id: 1,
    title: 'Fullstack Developer React/Node',
    company: 'DataX',
    publishedAt: '2026-05-08',
    description: 'Incididunt non ex ex amet aute id et eu. Elit excepteur quis dolor. Nostrud aute enim Lorem Lorem duis duis voluptate amet sunt anim dolore duis aliqua veniam cillum. Id labore consectetur ad ipsum labore dolore Lorem ea enim sint consectetur elit. Enim amet fugiat irure excepteur amet esse. Sunt veniam fugiat et dolor amet officia deserunt cillum esse ut eu anim aliquip quis. Reprehenderit proident mollit laborum qui magna consectetur anim aute voluptate duis excepteur.',
    salary: '45-55k€',
    skills: ['React', 'Node.js', 'PostgreSQL'],
    location: 'Paris',
    contractType: 'Permanent contract',
    remoteType: 'Hybrid Teleworking',
    companyType: 'Startup',
    experience: 2,
  },
  {
    id: 2,
    title: 'Data Analyst Junior',
    company: 'XYZ',
    publishedAt: '2026-05-07',
    description: 'Incididunt non ex ex amet aute id et eu. Elit excepteur quis dolor. Nostrud aute enim Lorem Lorem duis duis voluptate amet sunt anim dolore duis aliqua veniam cillum. Id labore consectetur ad ipsum labore dolore Lorem ea enim sint consectetur elit. Enim amet fugiat irure excepteur amet esse. Sunt veniam fugiat et dolor amet officia deserunt cillum esse ut eu anim aliquip quis. Reprehenderit proident mollit laborum qui magna consectetur anim aute voluptate duis excepteur.',
    salary: '38-42k€',
    skills: ['SQL', 'Python', 'Power BI'],
    location: 'Lyon',
    contractType: 'Fixed term',
    remoteType: '100% Teleworking',
    companyType: 'Service Company',
    experience: 0,
  },
  {
    id: 3,
    title: 'Data Analyst Junior',
    company: '222',
    publishedAt: '2026-05-07',
    description: 'Incididunt non ex ex amet aute id et eu. Elit excepteur quis dolor. Nostrud aute enim Lorem Lorem duis duis voluptate amet sunt anim dolore duis aliqua veniam cillum. Id labore consectetur ad ipsum labore dolore Lorem ea enim sint consectetur elit. Enim amet fugiat irure excepteur amet esse. Sunt veniam fugiat et dolor amet officia deserunt cillum esse ut eu anim aliquip quis. Reprehenderit proident mollit laborum qui magna consectetur anim aute voluptate duis excepteur.',
    salary: '38-42k€',
    skills: ['SQL', 'Python', 'Power BI'],
    location: 'Lyon',
    contractType: 'Fixed term',
    remoteType: '100% Teleworking',
    companyType: 'Service Company',
    experience: 0,
  },
];
// For test purpose end

const Search = () => {
  const [filters, setFilters] = useState({});
  const [dateRange, setDateRange] = useState({
    label: 'ALL TIME',
    range: { start: '2000-01-01', end: new Date().toISOString().slice(0, 10) }
  });
  const [offers, setOffers] = useState(ALL_OFFERS);
  const [loading, setLoading] = useState(false);

  // Filters/Date Range
  const applyFilters = useCallback(() => {
    setLoading(true);
    // Delay
    setTimeout(() => {
      let filtered = [...ALL_OFFERS];

      // Contract
      if (filters.contractTypes && filters.contractTypes.length > 0) {
        filtered = filtered.filter(o => filters.contractTypes.includes(o.contractType));
      }
      // Remote
      if (filters.remoteTypes && filters.remoteTypes.length > 0) {
        filtered = filtered.filter(o => filters.remoteTypes.includes(o.remoteType));
      }
      // Min Salary
      if (filters.salaryMin && Number(filters.salaryMin) > 0) {
        filtered = filtered.filter(o => {
          const firstNum = parseInt(o.salary, 10);
          return !isNaN(firstNum) && firstNum >= Number(filters.salaryMin);
        });
      }
      // Experience
      if (filters.experienceMin !== undefined || filters.experienceMax !== undefined) {
        const minExp = Number(filters.experienceMin) || 0;
        const maxExp = Number(filters.experienceMax) ?? 20;
        filtered = filtered.filter(o => {
          const exp = o.experience ?? 0;
          return exp >= minExp && exp <= maxExp;
        });
      }
      // Company Type
      if (filters.companyTypes && filters.companyTypes.length > 0) {
        filtered = filtered.filter(o => filters.companyTypes.includes(o.companyType));
      }
      // Date range
      if (dateRange.range) {
        const start = new Date(dateRange.range.start);
        const end = new Date(dateRange.range.end);
        filtered = filtered.filter(o => {
          const pub = new Date(o.publishedAt);
          return pub >= start && pub < end;
        });
      }

      setOffers(filtered);
      setLoading(false);
    }, 300);
  }, [filters, dateRange]);

  // Apply filters
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  useEffect(() => {
    const onScroll = () => { };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handlers 
  // Handler FilterBar
  const handleApplyFilters = (appliedFilters) => {
    setFilters(appliedFilters);
  };

  // handler Date Range
  const handleDateRangeSelect = (selected) => {
    setDateRange(selected);
  };

  return (

    <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100%', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", alignItems: 'center', animation: 'fadeUp 0.5s ease-in-out' }}>
      <FilterBar filters={filters} onChange={setFilters} onApply={handleApplyFilters} />

      {/* Illustration */}
      <div style={{ marginTop: '0', display: 'flex', height: '100%', width: '100%', maxHeight: '100px', boxSizing: 'border-box', overflow: 'hidden', justifyContent: 'center' }}>
        <img src="/error404.png" alt="Search Illustration" style={{ objectFit: 'cover', width: '100%', height: 'auto', minHeight: '100%', objectPosition: 'bottom', opacity: '0.8' }} />
      </div>

      {/* Search Bar */}
      <div style={{ display: 'flex', marginLeft: 'auto', marginRight: 'auto', width: '80%', maxWidth: '1200px', padding: '20px 0', boxSizing: 'border-box', position: 'sticky', top: '80px', zIndex: 999 }}>
        <SearchBar />
      </div>

      {/* Offers section */}
      <div style={{ marginTop: '0', display: 'block', minHeight: '100vh', width: '100%', padding: '0 40px 80px', margin: '0 auto', overflow: 'visible', boxSizing: 'border-box', position: 'relative', borderRadius: '16px 16px 0 0', boxShadow: 'var(--search-offers-sec-boxshadow)', scrollBehavior: 'smooth' }}>
        <div style={{ display: 'flex', marginLeft: 'auto', marginRight: 'auto', width: '100%', maxWidth: '1400px', padding: '0px 0', boxSizing: 'border-box', position: 'relative', top: '0', minHeight: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 'auto', marginRight: 'auto', width: '100%', maxWidth: '1200px', padding: '20px 0 0 0', boxSizing: 'border-box', position: 'relative', top: '0', minHeight: '100vh', gap: '20px' }}>

            {/* Stats + Sort */}
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', margin: '0', width: '100%', maxWidth: '1200px', padding: '0', position: 'relative', height: '100%', minHeight: '0%', maxHeight: '80px', color: 'var(--text)', boxSizing: 'border-box', alignContent: 'center', alignItems: 'center' }}>
              <div style={{ display: 'flex', width: '100%', maxWidth: 'fit-content', padding: 0, position: 'relative', height: '100%', minHeight: '0%', maxHeight: '100%', alignContent: 'center', alignItems: 'center', fontSize: '24px', fontWeight: '600', boxSizing: 'border-box' }}>
                {offers.length} OFFER(S)
              </div>
              {/* Date Range Dropdown */}
              <div style={{ display: 'flex', width: '100%', maxWidth: 'fit-content', padding: 0, position: 'relative', height: 'fit-content', minHeight: '0%', maxHeight: '100%', alignContent: 'center', alignItems: 'center', boxSizing: 'border-box' }}>
                <DateRangeDropdown selectedLabel={dateRange.label} onSelect={handleDateRangeSelect} />
              </div>
            </div>

            {/* Offers List */}
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%', padding: '0', position: 'relative', margin: '0', flex: 1, alignContent: 'flex-start', alignItems: 'flex-start', gap: '35px', boxSizing: 'border-box' }}>
              {loading ? (
                <p>Loading...</p>
              ) : offers.length === 0 ? (
                <p style={{ color: '#666' }}>No offers found. Adjust your search/filters.</p>
              ) : (
                offers.map(offer => <OfferCard key={offer.id} offer={offer} />)
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(255,140,0,0.22); }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default Search;