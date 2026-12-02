import { ArrowDownRight, ArrowRight, GraduationCap, Plus, UserCheck, Users, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import StudentTable from '../components/StudentTable.jsx';
import { ErrorState, LoadingState } from '../components/PageState.jsx';
import { useStudents } from '../context/StudentContext.jsx';

export default function Dashboard() {
  const { students, loading, error, refresh, deleteStudent } = useStudents();
  const active = students.filter((student) => student.status === 'Active').length;
  const recent = [...students].sort((a, b) => new Date(b.enrollmentDate) - new Date(a.enrollmentDate)).slice(0, 5);
  const departmentCount = new Set(students.map((student) => student.department)).size;
  const enrollmentMonths = getEnrollmentMonths(students);
  const enrollmentPeak = Math.max(...enrollmentMonths.map((month) => month.count), 1);

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name}'s record? This cannot be undone.`)) return;
    try { await deleteStudent(student.id); } catch (deleteError) { window.alert(deleteError.message); }
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="dashboard-page">
      <div className="page-heading dashboard-heading">
        <div><p className="eyebrow">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}</p><h1>Good morning, Alex <span className="wave">✦</span></h1><p className="page-subtitle">Here’s what’s happening across your campus today.</p></div>
        <Link to="/students/new" className="button button-primary"><Plus size={18} /> Add new student</Link>
      </div>
      <section className="metric-grid" aria-label="Student statistics">
        <MetricCard title="Total students" value={students.length.toLocaleString()} caption="All records" icon={<Users size={19} />} tone="indigo" footnote="in the campus directory" />
        <MetricCard title="Active students" value={active.toLocaleString()} caption="Active now" icon={<UserCheck size={19} />} tone="green" footnote="currently enrolled" />
        <MetricCard title="New registrations" value={students.filter((student) => daysAgo(student.enrollmentDate) <= 30).length.toString().padStart(2, '0')} caption="Last 30 days" icon={<UserPlus size={19} />} tone="orange" footnote="recent student signups" />
        <MetricCard title="Departments" value={departmentCount.toString().padStart(2, '0')} caption="Academic" icon={<GraduationCap size={19} />} tone="purple" footnote="programs represented" />
      </section>

      <section className="insights-grid">
        <div className="panel enrollment-panel">
          <div className="panel-heading"><div><h2>Student enrollment</h2><p>Enrollment activity throughout the year</p></div><select aria-label="Enrollment timeframe" defaultValue="This year"><option>This year</option><option>This semester</option></select></div>
          <div className="chart-summary"><strong>{students.length.toLocaleString()}</strong><span>students in directory</span><span className="trend-badge">Live</span></div>
          <div className="chart-area" aria-label="Enrollment registrations by month">
            <div className="chart-labels"><span>{enrollmentPeak}</span><span>{Math.round(enrollmentPeak * 0.75)}</span><span>{Math.round(enrollmentPeak * 0.5)}</span><span>0</span></div>
            <div className="chart-plot"><div className="chart-gridlines"><i /><i /><i /><i /></div><div className="bar-chart">{enrollmentMonths.map((month, index) => <div key={month.label} className="bar-group"><div className={`chart-bar ${index === enrollmentMonths.length - 1 ? 'chart-bar-highlight' : ''}`} style={{ height: `${Math.max((month.count / enrollmentPeak) * 92, 3)}%` }} title={`${month.label}: ${month.count} registrations`} /></div>)}</div></div>
          </div>
          <div className="chart-months">{enrollmentMonths.map((month) => <span key={month.label}>{month.label}</span>)}</div>
        </div>
        <div className="panel distribution-panel">
          <div className="panel-heading"><div><h2>By department</h2><p>Student distribution</p></div><button className="dots-button" aria-label="More department options">···</button></div>
          <div className="department-total"><strong>{students.length}</strong><span>students</span></div>
          <div className="department-bars">
            {getDepartmentBreakdown(students).map((department, index) => <div className="department-row" key={department.name}><div className="department-label"><span className={`department-dot dot-${index}`} />{department.name}<b>{department.count}</b></div><div className="department-track"><div className={`department-fill fill-${index}`} style={{ width: `${students.length ? Math.max((department.count / students.length) * 100, 4) : 0}%` }} /></div></div>)}
          </div>
          <Link to="/students" className="text-link">View all students <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="panel recent-panel">
        <div className="panel-heading recent-heading"><div><h2>Recently added students</h2><p>The latest additions to your campus community</p></div><Link to="/students" className="button button-outline button-small">View all students <ArrowRight size={15} /></Link></div>
        {students.length ? <StudentTable students={recent} onDelete={handleDelete} compact /> : <div className="empty-dashboard"><span className="empty-icon"><Users size={21} /></span><strong>Your student list is ready</strong><p>Add your first student to see activity here.</p><Link to="/students/new" className="button button-primary button-small"><Plus size={16} /> Add student</Link></div>}
      </section>
      <p className="dashboard-footnote"><ArrowDownRight size={14} /> Student totals are updated from your current records.</p>
    </div>
  );
}

function MetricCard({ title, value, caption, icon, tone, footnote }) {
  return <article className="metric-card"><div className="metric-top"><span>{title}</span><span className={`metric-icon metric-${tone}`}>{icon}</span></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={`metric-change caption-${tone}`}>{caption}</span><span>{footnote}</span></div></article>;
}

function daysAgo(dateValue) {
  if (!dateValue) return Infinity;
  return Math.floor((Date.now() - new Date(dateValue).getTime()) / 86400000);
}

function getDepartmentBreakdown(students) {
  const counts = students.reduce((result, student) => {
    result[student.department] = (result[student.department] || 0) + 1;
    return result;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, count]) => ({ name, count }));
}

function getEnrollmentMonths(students) {
  const currentMonth = new Date();
  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 11 + index, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const count = students.filter((student) => student.enrollmentDate?.slice(0, 7) === key).length;
    return { label: date.toLocaleDateString('en-US', { month: 'short' }), count };
  });
}
