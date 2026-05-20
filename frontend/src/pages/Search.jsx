import { useEffect, useState, useCallback } from 'react';
import Footer from '../components/home/footer';
import SearchBar from '../components/search/search-bar';
import FilterBar from '../components/search/search-filter-bar';
import OfferCard from '../components/search/search-offer-card';
import DateRangeDropdown from '../components/search/date-range-dropdown';
import { Helmet } from 'react-helmet-async';
import './search.css';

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
    salary: '55-78k€',
    skills: ['SQL', 'Python', 'Power BI'],
    location: 'Lyon',
    contractType: 'Fixed term',
    remoteType: '100% Teleworking',
    companyType: 'Service Company',
    experience: 5,
  },
];
// For test purpose end

const Search = () => {
  const [dateRange, setDateRange] = useState({
    label: 'ALL TIME',
    range: { start: '2000-01-01', end: new Date().toISOString().slice(0, 10) }
  });
  const [offers, setOffers] = useState(ALL_OFFERS);
  const [loading, setLoading] = useState(false);

  const [lastAppliedFilters, setLastAppliedFilters] = useState({});

  const applyAllFilters = (filtersToApply, currentDateRange) => {
    setLoading(true);
    setTimeout(() => {
      let filtered = [...ALL_OFFERS];

      // Filters
      // Contract type
      if (filtersToApply.contractTypes?.length > 0) {
        filtered = filtered.filter(o => filtersToApply.contractTypes.includes(o.contractType));
      }
      // Remote type
      if (filtersToApply.remoteTypes?.length > 0) {
        filtered = filtered.filter(o => filtersToApply.remoteTypes.includes(o.remoteType));
      }
      // Salary
      if (filtersToApply.salaryMin && Number(filtersToApply.salaryMin) > 0) {
        filtered = filtered.filter(o => {
          const n = parseInt(o.salary, 10);
          return !isNaN(n) && n >= Number(filtersToApply.salaryMin);
        });
      }
      // Experience
      const minExp = filtersToApply.experienceMin !== undefined ? Number(filtersToApply.experienceMin) : 0;
      const maxExp = filtersToApply.experienceMax !== undefined ? Number(filtersToApply.experienceMax) : 20;
      filtered = filtered.filter(o => {
        const exp = o.experience ?? 0;
        return exp >= minExp && exp <= maxExp;
      });
      // Company type
      if (filtersToApply.companyTypes?.length > 0) {
        filtered = filtered.filter(o => filtersToApply.companyTypes.includes(o.companyType));
      }

      // Date
      if (currentDateRange.range) {
        const start = new Date(currentDateRange.range.start);
        const end = new Date(currentDateRange.range.end);
        filtered = filtered.filter(o => {
          const pub = new Date(o.publishedAt);
          return pub >= start && pub < end;
        });
      }

      setOffers(filtered);
      setLoading(false);
    }, 300);
  };

  const handleApplyFilters = (appliedFilters) => {
    setLastAppliedFilters(appliedFilters);
    applyAllFilters(appliedFilters, dateRange);
  };

  const handleDateRangeSelectAndFilter = (selected) => {
    setDateRange(selected);
    applyAllFilters(lastAppliedFilters, selected);
  };


  useEffect(() => {
    const onScroll = () => { };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  return (
    <div>
      <Helmet>
        <title>Search</title>
        <meta name="description" content="Search for job offers" />
      </Helmet>

      <main style={{ minHeight: '100vh', width: '100%', maxWidth: '100%', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", alignItems: 'center', animation: 'fadeUp 0.5s ease-in-out' }}>
        <FilterBar onApply={handleApplyFilters} />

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
                  <DateRangeDropdown selectedLabel={dateRange.label} onSelect={handleDateRangeSelectAndFilter} />
                </div>
              </div>

              {/* Offers List */}
              <div style={{ display: 'flex', flexDirection: 'column', width: '100%', padding: '0', position: 'relative', margin: '0', flex: 1, alignContent: 'flex-start', alignItems: 'flex-start', gap: '0.25rem', boxSizing: 'border-box' }}>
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
      </main>
    </div>
  );
};

export default Search;