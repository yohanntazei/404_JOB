// src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/home/footer';
import { Helmet } from 'react-helmet-async';
import CardLabel from '../components/dashboard/card-label';
import SalaryChart from '../components/dashboard/salary-chart';
import ContractBadges from '../components/dashboard/contract-badges';
import OfferCard from '../components/search/search-offer-card';
import { useAuth } from '../context/AuthContext';
import './dashboard.css';

const capitalize = (value) => {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
};

const getDisplayFirstName = (authUser) => {
  if (!authUser) return '';

  const storedName = authUser.firstName || authUser.firstname || authUser.name;
  if (typeof storedName === 'string' && storedName.trim()) {
    return capitalize(storedName.trim().split(/\s+/)[0]);
  }

  if (typeof authUser.email === 'string' && authUser.email.includes('@')) {
    const emailPrefix = authUser.email.split('@')[0].split(/[._-]/)[0];
    return capitalize(emailPrefix);
  }

  return '';
};

const Dashboard = () => {
  const { user: authUser } = useAuth();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [topSkills, setTopSkills] = useState([]);
  const [salaryDist, setSalaryDist] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [aiRecs, setAiRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (topSkills.length === 0) return;
    const interval = setInterval(() => setTick(x => (x + 1) % topSkills.length), 2000);
    return () => clearInterval(interval);
  }, [topSkills]);

  // useEffect(() => {
  //   const fetchDashboardData = async () => {
  //     try {
  //       setLoading(true);
  //       setError(null);
  //       setUser(null);
  //       setStats(null);
  //       setTopSkills([]);
  //       setSalaryDist([]);
  //       setContracts([]);
  //       setAiRecs([]);
  //     } catch (err) {
  //       setError('Error fetching dashboard data.');
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchDashboardData();
  // }, []);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // For test purpose 
        const userMock = {
          name: getDisplayFirstName(authUser),
          skills: ['React', 'Node.js', 'Python'],
        };

        const statsMock = {
          totalOffers: 1284,
          newToday: 38,
          savedOffers: 7,
          appliedOffers: 3,
        };

        const topSkillsMock = [
          { name: 'React', count: 312 },
          { name: 'Python', count: 278 },
          { name: 'Node.js', count: 241 },
          { name: 'TypeScript', count: 198 },
          { name: 'Docker', count: 176 },
          { name: 'AWS', count: 143 },
        ];

        const salaryDistMock = [
          { range: '< 35k', count: 8 },
          { range: '35-45k', count: 22 },
          { range: '45-55k', count: 41 },
          { range: '55-65k', count: 35 },
          { range: '65-75k', count: 19 },
          { range: '> 75k', count: 11 },
        ];

        const contractsMock = [
          { type: 'CDI', count: 641, color: '#FF8C00' },
          { type: 'CDD', count: 213, color: '#56C2FF' },
          { type: 'Stage', count: 289, color: '#82FF9E' },
          { type: 'Alternance', count: 141, color: '#FF6B9D' },
        ];


        const aiRecsMock = [
          {
            id: 1,
            title: 'Fullstack Developer React/Node',
            company: 'DataX',
            publishedAt: '2026-05-12',
            description:
              'We are looking for a skilled fullstack developer to join our team and build amazing products.',
            salary: '45-55k€',
            skills: ['React', 'Node.js', 'PostgreSQL'],
            location: 'Paris',
            contractType: 'Permanent contract',
            remoteType: 'Hybrid Teleworking',
            companyType: 'Startup',
            experience: 2,
            companyLogo: '',
            relevanceScore: 97,
          },
          {
            id: 2,
            title: 'DevOps Engineer',
            company: 'CloudSys',
            publishedAt: '2026-05-10',
            description:
              'Join our infrastructure team to design and maintain highly available cloud systems.',
            salary: '65-75k€',
            skills: ['AWS', 'Kubernetes', 'Terraform'],
            location: 'Remote',
            contractType: 'Permanent contract',
            remoteType: '100% Teleworking',
            companyType: 'Software Editor',
            experience: 4,
            companyLogo: '',
            relevanceScore: 91,
          },
          {
            id: 3,
            title: 'Backend Python Engineer',
            company: 'FinTech AI',
            publishedAt: '2026-05-08',
            description:
              'Develop scalable microservices and data pipelines for our AI-powered fintech platform.',
            salary: '55-65k€',
            skills: ['Python', 'Django', 'PostgreSQL'],
            location: 'Lyon',
            contractType: 'Permanent contract',
            remoteType: 'Hybrid Teleworking',
            companyType: 'Product Company',
            experience: 3,
            companyLogo: '',
            relevanceScore: 88,
          },
          {
            id: 4,
            title: 'Frontend React Developer',
            company: 'Startup.io',
            publishedAt: '2026-05-05',
            description:
              'Build beautiful and performant user interfaces for our SaaS product.',
            salary: '40-50k€',
            skills: ['React', 'TypeScript', 'Tailwind CSS'],
            location: 'Bordeaux',
            contractType: 'Fixed term',
            remoteType: 'Hybrid Teleworking',
            companyType: 'Startup',
            experience: 1,
            companyLogo: '',
            relevanceScore: 84,
          },
        ];

        setUser(userMock);
        setStats(statsMock);
        setTopSkills(topSkillsMock);
        setSalaryDist(salaryDistMock);
        setContracts(contractsMock);
        setAiRecs(aiRecsMock);
        // For test purpose

      } catch (err) {
        setError('Error fetching dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [authUser]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg)',
          color: '#fff',
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg)',
          color: 'red',
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ animation: 'fadeIn 0.2s ease-out', }}>
      <Helmet>
        <title>Dashboard</title>
        <meta name="description" content="Dashboard" />
      </Helmet>

      <div
        className="dashboard-wrapper"
        style={{
          background: 'var(--bg)',
          color: 'var(--text)',
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <div className="dashboard-container">
          <div className="dashboard-grid">
            {/* Welcome */}
            <div
              className="bento-card bento-welcome"
              style={{
                background: 'linear-gradient(135deg, rgba(255,140,0,0.08) 78%, rgba(255,70,0,0.04) 100%)',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  color: '#FF8C00',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                Welcome back
              </div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '28px',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: '8px',
                  color: 'var(--text)',
                }}
              >
                Hello{user?.name ? `, ${user.name}` : ''}.
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-subtle)', marginBottom: '20px' }}>
                {stats
                  ? `${stats.newToday} new offers since yesterday.`
                  : 'Your dashboard is ready.'}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {user?.skills?.map(s => (
                  <span
                    key={s}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '99px',
                      background: 'rgba(255,140,0,0.1)',
                      border: '1px solid rgba(255,140,0,0.2)',
                      fontSize: '12px',
                      color: '#FF8C00',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '-30px',
                  right: '-30px',
                  width: '120px',
                  height: '120px',
                  background:
                    'radial-gradient(circle, rgba(255,140,0,0.15) 0%, transparent 70%)',
                  borderRadius: '50%',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Total offers */}
            <div
              className="bento-card bento-total"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <CardLabel>Total Offers</CardLabel>
              <div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: '48px',
                    fontWeight: 800,
                    color: 'var(--text)',
                    lineHeight: 1,
                  }}
                >
                  {stats?.totalOffers?.toLocaleString() ?? '—'}
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-subtle)',
                    marginTop: '4px',
                  }}
                >
                  Indexed from WeLoveDevs
                </div>
              </div>
            </div>

            {/* Trending Skill */}
            <div
              className="bento-card bento-trending"
              style={{ overflow: 'hidden' }}
            >
              <CardLabel>Trending Skill</CardLabel>
              {topSkills.length > 0 ? (
                <>
                  <div style={{ position: 'relative', height: '80px', overflow: 'hidden' }}>
                    {topSkills.map((s, i) => (
                      <div
                        key={s.name}
                        style={{
                          position: 'absolute',
                          width: '100%',
                          opacity: i === tick ? 1 : 0,
                          transform: `translateY(${i === tick ? 0 : 20}px)`,
                          transition: 'all 0.5s ease',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "'Syne', sans-serif",
                            fontSize: '36px',
                            fontWeight: 800,
                            color: '#FFB256',
                          }}
                        >
                          {s.name}
                        </div>
                        <div
                          style={{
                            fontSize: '13px',
                            color: 'var(--text-subtle)',
                            marginTop: '4px',
                          }}
                        >
                          {s.count} active offers
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
                    {topSkills.map((_, i) => (
                      <div
                        key={i}
                        style={{
                          height: '2px',
                          flex: 1,
                          background: i === tick ? '#FFB256' : 'var(--border-subtle)',
                          borderRadius: '99px',
                          transition: 'background 0.3s',
                        }}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <p style={{ color: 'var(--text-subtle)' }}>No skill data yet.</p>
              )}
            </div>

            {/* Salary Distribution */}
            <div className="bento-card bento-salary">
              <CardLabel>Salary Distribution</CardLabel>
              <div
                style={{
                  fontSize: '11px',
                  color: 'var(--text-subtle)',
                  marginTop: '-8px',
                  marginBottom: '12px',
                }}
              >
                Based on {stats?.totalOffers ?? 0} indexed offers
              </div>
              <div style={{ marginTop: '25%' }}>
                <SalaryChart data={salaryDist} />
              </div>
              {salaryDist.length > 0 && (
                <div
                  style={{
                    marginTop: '12px',
                    fontSize: '12px',
                    color: 'var(--text-subtle)',
                    textAlign: 'center',
                  }}
                >
                  Median: <span style={{ color: '#FF8C00', fontWeight: 600 }}>48k€</span>
                </div>
              )}
            </div>

            {/* Contract Types */}
            <div className="bento-card bento-contracts">
              <CardLabel>Contract Types</CardLabel>
              <ContractBadges data={contracts} total={stats?.totalOffers} />
            </div>

            {/* AI Recommendations */}
            <div
              className="bento-card bento-ai"
              style={{
                background: 'linear-gradient(135deg, rgba(20, 22, 28, 0.78) 0%, rgba(12, 14, 18, 0.81) 100%)',
                border: '1px solid rgba(255,140,0,0.15)',
                maxHeight: '50vh',
                overflowY: 'auto',
                scrollbarWidth: 'none',

              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', width: 'fit-content' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ width: '3px', height: '14px', background: '#E67E22', borderRadius: '99px' }} />
                    <div style={{ width: '3px', height: '14px', background: '#E67E22', borderRadius: '99px' }} />
                  </div>
                  <div style={{ width: '16px', height: '3px', background: '#E67E22', borderRadius: '99px' }} />
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: 700, color: '#fff' }}>
                  Recommendations
                </span>
                <span style={{
                  marginLeft: 'auto',
                  fontSize: '10px',
                  padding: '3px 8px',
                  background: 'rgba(255,140,0,0.1)',
                  border: '1px solid rgba(255,140,0,0.2)',
                  borderRadius: '99px',
                  color: '#FF8C00',
                  fontWeight: 600,
                }}>
                  404
                </span>
              </div>

              {/* Recommendations List */}
              {aiRecs.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {aiRecs.map(rec => (
                    <OfferCard key={rec.id} offer={rec} />
                  ))}
                </div>
              ) : (
                <p style={{ color: '#fff' }}>No recommendations yet.</p>
              )}

              <div style={{ marginTop: '12px', fontSize: '11px', color: 'rgba(255,255,255,0.2)', textAlign: 'center' }}>
                From your profile bookmarks
              </div>
            </div>

          </div>
        </div>

        <Footer />

        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
          }
          * { box-sizing: border-box; }
        `}</style>
      </div>
    </div>
  );
};

export default Dashboard;
