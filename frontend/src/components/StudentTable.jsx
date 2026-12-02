import { Eye, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function initials(name = '') {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
}

const avatarColors = ['avatar-peach', 'avatar-sky', 'avatar-green', 'avatar-purple', 'avatar-rose'];

export default function StudentTable({ students, onDelete, compact = false }) {
  if (!students.length) {
    return <div className="empty-state"><div className="empty-icon"><Eye size={21} /></div><strong>No students found</strong><p>Try changing your search or filters.</p></div>;
  }
  return (
    <div className="table-scroll">
      <table className="student-table">
        <thead><tr><th><input type="checkbox" aria-label="Select all students" /></th><th>STUDENT</th><th>STUDENT ID</th><th>DEPARTMENT</th><th>COURSE</th><th>STATUS</th><th /></tr></thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td><input type="checkbox" aria-label={`Select ${student.name}`} /></td>
              <td><div className="student-identity"><div className={`avatar ${avatarColors[index % avatarColors.length]}`}>{initials(student.name)}</div><div><Link className="student-name" to={`/students/${student.id}`}>{student.name}</Link><span className="student-email">{student.email}</span></div></div></td>
              <td className="id-cell">STU-{String(student.id).padStart(4, '0')}</td>
              <td>{student.department}</td>
              <td className="course-cell">{student.course}</td>
              <td><span className={`status-badge ${student.status === 'Active' ? 'status-active' : 'status-inactive'}`}><i />{student.status || 'Active'}</span></td>
              <td><div className="row-actions">
                <Link to={`/students/${student.id}`} className="row-action" aria-label={`View ${student.name}`}><Eye size={16} /></Link>
                <Link to={`/students/${student.id}/edit`} className="row-action" aria-label={`Edit ${student.name}`}><Pencil size={15} /></Link>
                <button className="row-action delete-action" aria-label={`Delete ${student.name}`} onClick={() => onDelete(student)}><Trash2 size={15} /></button>
                {!compact && <button className="row-action more-action" aria-label="More actions"><MoreHorizontal size={17} /></button>}
              </div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
