import { useEffect, useState } from 'react';
import Footer from '../components/home/footer';
import SearchBar from '../components/search/search-bar';
import FilterModal from '../components/search/search-filter-bar';
import OfferCard from '../components/search/search-offer-card';
import DateRangeDropdown from '../components/search/date-range-dropdown';
import { Helmet } from 'react-helmet-async';
import { normalizeOffer, offersApi } from '../services/api';
import './search.css';

const Search = () => {
  const [dateRange, setDateRange] = useState({
    label: 'ALL TIME',
    range: { start: '2000-01-01', end: new Date().toISOString().slice(0, 10) }
  });
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [lastAppliedFilters, setLastAppliedFilters] = useState({});
  const [lastSearch, setLastSearch] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const applyAllFilters = async (filtersToApply = {}, currentDateRange = dateRange, searchToApply = lastSearch) => {
    setLoading(true);
    setError(null);

    try {
      const result = await offersApi.list({
        limit: 100,
        search: searchToApply.query,
        location: searchToApply.location,
        contractType: filtersToApply.contractTypes?.[0],
        salaryMin: filtersToApply.salaryMin ? Number(filtersToApply.salaryMin) * 1000 : undefined,
      });

      let filtered = (result.data || []).map(normalizeOffer);

      if (filtersToApply.remoteTypes?.length > 0) {
        filtered = filtered.filter(o => filtersToApply.remoteTypes.includes(o.remoteType));
      }

      const minExp = filtersToApply.experienceMin !== undefined ? Number(filtersToApply.experienceMin) : 0;
      const maxExp = filtersToApply.experienceMax !== undefined ? Number(filtersToApply.experienceMax) : 20;
      filtered = filtered.filter(o => {
        const exp = o.experience ?? 0;
        return exp >= minExp && exp <= maxExp;
      });

      if (filtersToApply.companyTypes?.length > 0) {
        filtered = filtered.filter(o => filtersToApply.companyTypes.includes(o.companyType));
      }

      if (currentDateRange.range) {
        const start = new Date(currentDateRange.range.start);
        const end = new Date(currentDateRange.range.end);
        filtered = filtered.filter(o => {
          const pub = new Date(o.publishedAt);
          return pub >= start && pub <= end;
        });
      }

      setOffers(filtered);
    } catch (error) {
      setError(error.message);
      setOffers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (appliedFilters) => {
    setLastAppliedFilters(appliedFilters);
    applyAllFilters(appliedFilters, dateRange);
  };

  const handleDateRangeSelectAndFilter = (selected) => {
    setDateRange(selected);
    applyAllFilters(lastAppliedFilters, selected, lastSearch);
  };

  const handleSearch = (search) => {
    setLastSearch(search);
    applyAllFilters(lastAppliedFilters, dateRange, search);
  };


  useEffect(() => {
    const onScroll = () => { };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    applyAllFilters({}, dateRange, {});
  }, []);


  return (
    <div>
      <Helmet>
        <title>Search</title>
        <meta name="description" content="Search for job offers" />
      </Helmet>

      <main style={{ minHeight: '100vh', width: '100%', maxWidth: '100%', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", alignItems: 'center', animation: 'fadeUp 0.5s ease-in-out' }}>
        <FilterModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onApply={handleApplyFilters}
        />

        {/* Illustration */}
        <div style={{ marginTop: '0', display: 'flex', height: '100%', width: '100%', maxHeight: '100px', boxSizing: 'border-box', overflow: 'hidden', justifyContent: 'center' }}>
          <img src="/error404.png" alt="Search Illustration" style={{ objectFit: 'cover', width: '100%', height: 'auto', minHeight: '100%', objectPosition: 'bottom', opacity: '0.8' }} />
        </div>

        {/* Search Bar */}
        <div style={{ display: 'flex', marginLeft: 'auto', marginRight: 'auto', width: '80%', maxWidth: '1200px', padding: '20px 0', boxSizing: 'border-box', position: 'sticky', top: '80px', zIndex: 999 }}>
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </div>

        {/* Offers section */}
        <div style={{ marginTop: '0', display: 'block', minHeight: '100vh', width: '100%', padding: '0 40px 80px', margin: '0 auto', overflow: 'visible', boxSizing: 'border-box', position: 'relative', borderRadius: '16px 16px 0 0', boxShadow: 'var(--search-offers-sec-boxshadow)', scrollBehavior: 'smooth' }}>
          <div style={{ display: 'flex', marginLeft: 'auto', marginRight: 'auto', width: '100%', maxWidth: '1400px', padding: '0px 0', boxSizing: 'border-box', position: 'relative', minHeight: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 'auto', marginRight: 'auto', width: '100%', maxWidth: '1200px', padding: '20px 0 0 0', boxSizing: 'border-box', position: 'relative', minHeight: '100vh', gap: '20px' }}>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', width: '100%', maxWidth: '1200px', alignItems: 'center', boxSizing: 'border-box' }}>

                {/* Stats filters date */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ fontSize: '24px', fontWeight: '600' }}>
                    {offers.length} OFFER(S)
                  </div>

                  {/*Filters Button*/}
                  <button
                    onClick={() => setIsModalOpen(true)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#FF8C00',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 18px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '14px',
                      boxShadow: '0 4px 12px rgba(255, 140, 0, 0.2)',
                      transition: 'transform 0.1s'
                    }}
                    onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.96)'}
                    onMouseUp={(e) => e.currentTarget.style.transform = 'none'}
                  >
                    <span>Filters</span>
                    <span style={{ fontSize: '16px' }}>⊶</span>
                  </button>
                </div>

                {/* Dropdown Date Range */}
                <div>
                  <DateRangeDropdown selectedLabel={dateRange.label} onSelect={handleDateRangeSelectAndFilter} />
                </div>
              </div>

              {/* Offers List */}
              <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '0.25rem' }}>
                {loading ? (
                  <p>Loading...</p>
                ) : error ? (
                  <p style={{ color: '#EF4444' }}>{error}</p>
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
