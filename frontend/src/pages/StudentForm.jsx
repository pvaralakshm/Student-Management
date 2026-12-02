import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Save } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/PageState.jsx';
import { useStudents } from '../context/StudentContext.jsx';
import { studentsApi } from '../api/students.js';

const emptyStudent = { name: '', email: '', phone: '', gender: '', dateOfBirth: '', department: '', course: '', address: '', status: 'Active' };
const departmentOptions = ['Computer Science', 'Business', 'Design', 'Engineering', 'Psychology'];

export default function StudentForm({ editing = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createStudent, updateStudent } = useStudents();
  const [form, setForm] = useState(emptyStudent);
  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!editing) return;
    let active = true;
    studentsApi.get(id).then((student) => {
      if (active) setForm({ ...emptyStudent, ...student });
    }).catch((error) => {
      if (active) setLoadError(error.response?.data?.message || error.message || 'Could not load this student.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [editing, id]);

  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSaving(true);
    try {
      const saved = editing ? await updateStudent(id, form) : await createStudent(form);
      navigate(`/students/${saved.id}`, { replace: true });
    } catch (error) {
      setFormError(error.response?.data?.message || error.message || 'Could not save this student.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="Loading student details…" />;
  if (loadError) return <ErrorState message={loadError} />;

  return (
    <div className="form-page">
      <Link to={editing ? `/students/${id}` : '/students'} className="back-link"><ArrowLeft size={16} /> Back to {editing ? 'profile' : 'students'}</Link>
      <div className="page-heading form-heading"><div><p className="eyebrow">{editing ? 'STUDENT RECORD' : 'NEW ENROLLMENT'}</p><h1>{editing ? 'Edit student' : 'Add a student'}</h1><p className="page-subtitle">{editing ? 'Update student details and enrollment information.' : 'Enter the details below to add someone to your campus community.'}</p></div></div>
      <form className="panel student-form" onSubmit={submit}>
        {formError && <div className="form-error" role="alert">{formError}</div>}
        <div className="form-section"><div className="form-section-heading"><div className="section-number">01</div><div><h2>Personal information</h2><p>Basic details about the student</p></div></div>
          <div className="form-grid">
            <FormField label="Full name" required><input name="name" value={form.name} onChange={updateField} placeholder="e.g. Taylor Johnson" required minLength="2" maxLength="120" /></FormField>
            <FormField label="Email address" required><input type="email" name="email" value={form.email} onChange={updateField} placeholder="student@campus.edu" required maxLength="150" /></FormField>
            <FormField label="Phone number" required><input type="tel" name="phone" value={form.phone} onChange={updateField} placeholder="+1 (555) 000-0000" required maxLength="30" /></FormField>
            <FormField label="Gender"><select name="gender" value={form.gender} onChange={updateField}><option value="">Select gender</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option></select></FormField>
            <FormField label="Date of birth"><input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={updateField} max={new Date().toISOString().slice(0, 10)} /></FormField>
            <FormField label="Home address" className="full-field"><textarea name="address" value={form.address} onChange={updateField} placeholder="Street address, city, state" rows="3" maxLength="255" /></FormField>
          </div>
        </div>
        <div className="form-section"><div className="form-section-heading"><div className="section-number">02</div><div><h2>Academic information</h2><p>Program and enrollment details</p></div></div>
          <div className="form-grid">
            <FormField label="Department" required><select name="department" value={form.department} onChange={updateField} required><option value="">Select department</option>{departmentOptions.map((item) => <option key={item}>{item}</option>)}</select></FormField>
            <FormField label="Course / program" required><input name="course" value={form.course} onChange={updateField} placeholder="e.g. BSc Computer Science" required maxLength="120" /></FormField>
            <FormField label="Enrollment status"><select name="status" value={form.status} onChange={updateField}><option>Active</option><option>Inactive</option></select></FormField>
          </div>
        </div>
        <div className="form-footer"><span><span className="required-star">*</span> Required fields</span><div><Link to={editing ? `/students/${id}` : '/students'} className="button button-outline">Cancel</Link><button type="submit" className="button button-primary" disabled={saving}>{saving ? <span className="button-spinner" /> : editing ? <Save size={16} /> : <Check size={16} />}{saving ? 'Saving…' : editing ? 'Save changes' : 'Add student'}</button></div></div>
      </form>
    </div>
  );
}

function FormField({ label, required, className = '', children }) {
  return <label className={`form-field ${className}`}><span>{label}{required && <span className="required-star"> *</span>}</span>{children}</label>;
}
