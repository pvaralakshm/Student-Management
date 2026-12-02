import { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, Mail, MapPin, Pencil, Phone, Trash2, UserRound } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/PageState.jsx';
import { studentsApi } from '../api/students.js';
import { useStudents } from '../context/StudentContext.jsx';

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, deleteStudent } = useStudents();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    studentsApi.get(id).then((record) => { if (active) setStudent(record); })
      .catch((requestError) => { if (active) setError(requestError.response?.data?.message || requestError.message || 'Could not load this student.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, students]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${student.name}'s record? This cannot be undone.`)) return;
    try { await deleteStudent(id); navigate('/students', { replace: true }); }
    catch (deleteError) { setError(deleteError.response?.data?.message || deleteError.message || 'Could not delete this student.'); }
  };

  if (loading) return <LoadingState label="Loading student profile…" />;
  if (error) return <ErrorState message={error} />;
  if (!student) return <ErrorState message="Student not found." />;

  const initials = student.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="detail-page">
      <Link to="/students" className="back-link"><ArrowLeft size={16} /> Back to students</Link>
      <div className="page-heading"><div><p className="eyebrow">STUDENT PROFILE</p><h1>Student details</h1><p className="page-subtitle">View and manage this student’s information.</p></div><div className="heading-actions"><Link to={`/students/${id}/edit`} className="button button-outline"><Pencil size={16} /> Edit student</Link><button className="button button-danger-outline" onClick={handleDelete}><Trash2 size={16} /> Delete</button></div></div>
      <section className="panel profile-card">
        <div className="profile-hero"><div className="profile-avatar">{initials}</div><div className="profile-hero-info"><h2>{student.name}</h2><p>{student.course}</p><span className="status-badge status-active"><i />{student.status || 'Active'}</span></div><div className="profile-id">STUDENT ID<strong>STU-{String(student.id).padStart(4, '0')}</strong></div></div>
        <div className="profile-content"><div className="profile-section-title"><UserRound size={17} /><h3>Personal information</h3></div><div className="profile-info-grid"><InfoItem icon={<Mail size={17} />} label="Email address" value={student.email} /><InfoItem icon={<Phone size={17} />} label="Phone number" value={student.phone} /><InfoItem icon={<CalendarDays size={17} />} label="Date of birth" value={student.dateOfBirth ? new Date(`${student.dateOfBirth}T00:00:00`).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : 'Not provided'} /><InfoItem icon={<UserRound size={17} />} label="Gender" value={student.gender || 'Not provided'} /><InfoItem icon={<MapPin size={17} />} label="Address" value={student.address || 'Not provided'} /></div>
          <div className="profile-section-title academic-title"><CalendarDays size={17} /><h3>Academic information</h3></div><div className="profile-info-grid"><InfoItem label="Department" value={student.department} /><InfoItem label="Course / program" value={student.course} /><InfoItem label="Enrollment date" value={student.enrollmentDate || 'Not provided'} /></div>
        </div>
      </section>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return <div className="profile-info-item">{icon && <span className="info-icon">{icon}</span>}<div><span>{label}</span><strong>{value}</strong></div></div>;
}
