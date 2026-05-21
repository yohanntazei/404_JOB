import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Footer from '../components/home/footer';
import { companyApi } from '../services/api';

const EMPTY_FORM = {
  title: '', company: '', location: '', contractType: '',
  salaryMin: '', salaryMax: '', description: '', skills: '',
  remote: '', requiredExperience: '',
};

const CONTRACT_TYPES = ['permanent', 'internship', 'freelance', 'apprenticeship', 'part-time'];
const REMOTE_OPTIONS = ['none', 'partial', 'full'];

const CompanyDashboard = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await companyApi.myOffers();
      setOffers(res.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditingOffer(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (offer) => {
    setEditingOffer(offer);
    setForm({
      title: offer.title || '',
      company: offer.company || '',
      location: offer.location || '',
      contractType: offer.contract_type || offer.contractType || '',
      salaryMin: offer.salary_min ?? offer.salaryMin ?? '',
      salaryMax: offer.salary_max ?? offer.salaryMax ?? '',
      description: offer.description || '',
      skills: (offer.skills || []).join(', '),
      remote: offer.remote || '',
      requiredExperience: offer.required_experience ?? offer.requiredExperience ?? '',
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        skills: form.skills ? form.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
        salaryMin: form.salaryMin ? Number(form.salaryMin) : null,
        salaryMax: form.salaryMax ? Number(form.salaryMax) : null,
        requiredExperience: form.requiredExperience ? Number(form.requiredExperience) : null,
      };
      if (editingOffer) {
        await companyApi.updateOffer(editingOffer.id, payload);
      } else {
        await companyApi.createOffer(payload);
      }
      setModalOpen(false);
      load();
    } catch (e) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await companyApi.deleteOffer(id);
      setDeleteId(null);
      load();
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>
      <Helmet><title>Company Dashboard</title></Helmet>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 24px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>My Offers</h1>
          <button onClick={openCreate} style={btnStyle}>+ New Offer</button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p style={{ color: '#EF4444' }}>{error}</p>
        ) : offers.length === 0 ? (
          <p style={{ color: '#666' }}>No offers yet. Create your first one!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {offers.map(offer => (
              <div key={offer.id} style={cardStyle}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{offer.title}</div>
                  <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '4px' }}>
                    {[offer.location, offer.contract_type || offer.contractType].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => openEdit(offer)} style={editBtnStyle}>Edit</button>
                  <button onClick={() => setDeleteId(offer.id)} style={deleteBtnStyle}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div style={overlayStyle} onClick={() => setModalOpen(false)}>
          <div style={modalStyle} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: '20px', fontWeight: 700 }}>
              {editingOffer ? 'Edit Offer' : 'New Offer'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Field label="Title *" value={form.title} onChange={v => setForm(f => ({ ...f, title: v }))} />
              <Field label="Company name *" value={form.company} onChange={v => setForm(f => ({ ...f, company: v }))} />
              <Field label="Location" value={form.location} onChange={v => setForm(f => ({ ...f, location: v }))} />
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Contract type</label>
                  <select value={form.contractType} onChange={e => setForm(f => ({ ...f, contractType: e.target.value }))} style={inputStyle}>
                    <option value="">— select —</option>
                    {CONTRACT_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Remote</label>
                  <select value={form.remote} onChange={e => setForm(f => ({ ...f, remote: e.target.value }))} style={inputStyle}>
                    <option value="">— select —</option>
                    {REMOTE_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <Field label="Salary min (€)" type="number" value={form.salaryMin} onChange={v => setForm(f => ({ ...f, salaryMin: v }))} />
                <Field label="Salary max (€)" type="number" value={form.salaryMax} onChange={v => setForm(f => ({ ...f, salaryMax: v }))} />
                <Field label="Experience (years)" type="number" value={form.requiredExperience} onChange={v => setForm(f => ({ ...f, requiredExperience: v }))} />
              </div>
              <Field label="Skills (comma separated)" value={form.skills} onChange={v => setForm(f => ({ ...f, skills: v }))} />
              <div>
                <label style={labelStyle}>Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '24px' }}>
              <button onClick={() => setModalOpen(false)} style={cancelBtnStyle}>Cancel</button>
              <button onClick={handleSave} disabled={saving || !form.title.trim()} style={btnStyle}>
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div style={overlayStyle} onClick={() => setDeleteId(null)}>
          <div style={{ ...modalStyle, maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: '12px' }}>Delete offer?</h2>
            <p style={{ color: '#666', marginBottom: '24px' }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setDeleteId(null)} style={cancelBtnStyle}>Cancel</button>
              <button onClick={() => handleDelete(deleteId)} style={{ ...btnStyle, backgroundColor: '#EF4444' }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

const Field = ({ label, value, onChange, type = 'text' }) => (
  <div style={{ flex: 1 }}>
    <label style={labelStyle}>{label}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} style={inputStyle} />
  </div>
);

const labelStyle = { display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px', color: '#555' };
const inputStyle = { width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem', boxSizing: 'border-box', background: 'var(--bg)', color: 'var(--text)' };
const btnStyle = { backgroundColor: '#FF8C00', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' };
const editBtnStyle = { backgroundColor: 'transparent', border: '1px solid #FF8C00', color: '#FF8C00', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' };
const deleteBtnStyle = { backgroundColor: 'transparent', border: '1px solid #EF4444', color: '#EF4444', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' };
const cancelBtnStyle = { backgroundColor: 'transparent', border: '1px solid #ddd', color: 'var(--text)', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' };
const cardStyle = { display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '16px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' };
const overlayStyle = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 };
const modalStyle = { background: 'var(--bg)', borderRadius: '16px', padding: '32px', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' };

export default CompanyDashboard;
