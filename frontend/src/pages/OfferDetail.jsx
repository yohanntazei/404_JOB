import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/home/footer';
import OfferDetailView from '../components/search/offer-detail-view';
import OfferCard from '../components/search/search-offer-card';
import { Helmet } from 'react-helmet-async';
import { getAccessToken, normalizeOffer, offersApi } from '../services/api';

const OfferDetail = () => {
  const { id } = useParams();
  const [offer, setOffer] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    let cancelled = false;
    const fetchOffer = async () => {
      setLoading(true);
      setError(null);
      setRecommendations([]);

      try {
        const result = await offersApi.detail(id);
        if (cancelled) return;

        setOffer(normalizeOffer(result.data));

        if (getAccessToken()) {
          try {
            const recommendationResult = await offersApi.recommendations(id);
            if (!cancelled) {
              setRecommendations((recommendationResult.data || []).map(item => normalizeOffer(item.offer || item)));
            }
          } catch {
            if (!cancelled) setRecommendations([]);
          }
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message || 'Offer not found.');
          setOffer(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOffer();
    return () => { cancelled = true; };

  }, [id]);


  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', marginTop: '85px', color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>Loading...</div>);
  }

  if (error) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', marginTop: '85px', color: 'red', fontFamily: "'Syne', sans-serif" }}>{error}</div>);
  }

  if (!offer) {
    return null;
  }





  return (
    <div>
      <Helmet>
        <title>{offer.title}</title>
        <meta name="description" content={offer.description} />
      </Helmet>

      <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", overflowX: 'hidden', alignItems: 'center', animation: 'fadeUp 0.5s ease-in-out' }}>

        <main style={{ position: 'relative', width: '100%', minHeight: '100vh', marginTop: '80px' }}>
          <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '40px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
              {/* Back button */}
              <Link to="/search" style={{ display: 'inline-block', marginBottom: '24px', color: '#FF8C00', textDecoration: 'none', fontWeight: 550 }}>
                ← Back to results
              </Link>
              {/* Offer details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <OfferDetailView offer={offer} />

                {offer.url && (
                    <a
                        href={offer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          alignSelf: 'flex-end',
                          marginBottom: '24px',
                          color: '#fff',
                          backgroundColor: '#FF8C00',
                          textDecoration: 'none',
                          fontWeight: 600,
                          padding: '10px 24px',
                          borderRadius: '8px',
                          fontSize: '14px',
                          textAlign: 'center',
                          transition: 'background-color 0.2s',
                          cursor: 'pointer'
                }}>
                  Apply
                </a>
                    )}
              </div>
              {recommendations.length > 0 && (
                <section style={{ marginTop: '32px', marginBottom: '48px' }}>
                  <h2 style={{ color: 'var(--text)', marginBottom: '16px' }}>Similar offers</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {recommendations.map(recommendation => (
                      <OfferCard key={recommendation.id} offer={recommendation} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>




          {/* FOOTER */}
          < Footer />

          <style>{`
            @keyframes rotateGlow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(0deg); }
            }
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
      </div >
    </div >
  );
};

export default OfferDetail;
