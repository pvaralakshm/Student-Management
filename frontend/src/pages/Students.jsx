import { useMemo, useState } from 'react';
import { Download, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import StudentTable from '../components/StudentTable.jsx';
import { ErrorState, LoadingState } from '../components/PageState.jsx';
import { useStudents } from '../context/StudentContext.jsx';

export default function Students() {
  const { students, loading, error, refresh, deleteStudent } = useStudents();
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All departments');
  const [status, setStatus] = useState('All statuses');
  const departments = [...new Set(students.map((student) => student.department))].sort();
  const filtered = useMemo(() => students.filter((student) => {
    const searchable = `${student.name} ${student.email} ${student.id}`.toLowerCase();
    return searchable.includes(query.toLowerCase())
      && (department === 'All departments' || student.department === department)
      && (status === 'All statuses' || (student.status || 'Active') === status);
  }), [students, query, department, status]);

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name}'s record? This cannot be undone.`)) return;
    try { await deleteStudent(student.id); } catch (deleteError) { window.alert(deleteError.message); }
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="students-page">
      <div className="page-heading"><div><p className="eyebrow">CAMPUS DIRECTORY</p><h1>Students</h1><p className="page-subtitle">Manage and keep track of your student community.</p></div><Link to="/students/new" className="button button-primary"><Plus size={18} /> Add student</Link></div>
      <section className="panel directory-panel">
        <div className="directory-toolbar">
          <div><h2>All students <span className="subtle-count">{students.length}</span></h2><p>View and manage student records</p></div>
          <div className="toolbar-actions">
            <label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search students…" aria-label="Search students by name or ID" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</label>
            <select className="filter-select" value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department"><option>All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select>
            <select className="filter-select status-filter" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All statuses</option><option>Active</option><option>Inactive</option></select>
            <button className="button button-outline export-button" onClick={() => exportStudents(filtered)}><Download size={16} /> Export</button>
          </div>
        </div>
        <div className="active-filters"><SlidersHorizontal size={14} /><span>{filtered.length} students</span>{(department !== 'All departments' || status !== 'All statuses') && <button className="clear-filters" onClick={() => { setDepartment('All departments'); setStatus('All statuses'); }}>Clear filters <X size={13} /></button>}</div>
        <StudentTable students={filtered} onDelete={handleDelete} />
        <div className="table-footer"><span>Showing <strong>{filtered.length ? 1 : 0}–{filtered.length}</strong> of <strong>{filtered.length}</strong> students</span><span className="pagination-note">All records shown</span></div>
      </section>
    </div>
  );
}

function exportStudents(students) {
  const fields = ['id', 'name', 'email', 'phone', 'gender', 'department', 'course', 'status'];
  const csv = [fields.join(','), ...students.map((student) => fields.map((field) => `"${String(student[field] ?? '').replaceAll('"', '""')}"`).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'campusly-students.csv';
  link.click();
  URL.revokeObjectURL(url);
}
