import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { studentsApi } from '../api/students.js';

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setStudents(await studentsApi.list());
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Could not load student records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createStudent = async (student) => {
    const created = await studentsApi.create(student);
    setStudents((current) => [created, ...current]);
    return created;
  };
  const updateStudent = async (id, student) => {
    const updated = await studentsApi.update(id, student);
    setStudents((current) => current.map((item) => String(item.id) === String(id) ? updated : item));
    return updated;
  };
  const deleteStudent = async (id) => {
    await studentsApi.remove(id);
    setStudents((current) => current.filter((item) => String(item.id) !== String(id)));
  };

  const value = useMemo(() => ({
    students, loading, error, refresh, createStudent, updateStudent, deleteStudent,
  }), [students, loading, error, refresh]);

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) throw new Error('useStudents must be used within StudentProvider.');
  return context;
}
