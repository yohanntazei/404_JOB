import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import CTA from '../components/cta';
import Footer from '../components/footer';
import OfferDetailView from '../components/offer-detail-view';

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

const OfferDetail = () => {
  const { id } = useParams();
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchOffer = async () => {
      setLoading(true);

      const timer = setTimeout(() => {
        const found = ALL_OFFERS.find(o => o.id === parseInt(id));
        if (!cancelled) {
          if (found) {
            setOffer(found);
            setError(null);
          } else {
            setError('Offer not found.');
            setOffer(null);
          }
          setLoading(false);
        }
      }, 300);
      return () => clearTimeout(timer);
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

    <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", overflowX: 'hidden', alignItems: 'center', animation: 'fadeUp 0.5s ease-in-out' }}>

      <div style={{ position: 'relative', width: '100%', minHeight: '100vh', marginTop: '80px' }}>
        <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '40px' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
            {/* Back button */}
            <Link to="/search" style={{ display: 'inline-block', marginBottom: '24px', color: '#FF8C00', textDecoration: 'none', fontWeight: 550 }}>
              ← Back to results
            </Link>
            {/* Offer details */}
            <OfferDetailView offer={offer} />
          </div>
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

    </div >
  );
};

export default OfferDetail;