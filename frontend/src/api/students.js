import axios from 'axios';
import { demoStudents } from '../data/demoStudents.js';

const demoMode = import.meta.env.VITE_DEMO_MODE !== 'false';
const storageKey = 'campusly.students.v1';
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

function readDemoStudents() {
  const stored = localStorage.getItem(storageKey);
  if (!stored) {
    localStorage.setItem(storageKey, JSON.stringify(demoStudents));
    return [...demoStudents];
  }
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Unable to read saved demo students.', error);
    throw new Error('Saved demo student data is invalid. Clear this site’s local storage and try again.');
  }
}

function saveDemoStudents(students) {
  localStorage.setItem(storageKey, JSON.stringify(students));
}

export const studentsApi = {
  async list() {
    if (!demoMode) return (await http.get('/students')).data;
    return readDemoStudents().sort((a, b) => Number(b.id) - Number(a.id));
  },
  async get(id) {
    if (!demoMode) return (await http.get(`/students/${id}`)).data;
    const student = readDemoStudents().find((item) => String(item.id) === String(id));
    if (!student) throw new Error('Student not found.');
    return student;
  },
  async create(student) {
    if (!demoMode) return (await http.post('/students', student)).data;
    const students = readDemoStudents();
    const nextId = Math.max(1000, ...students.map((item) => Number(item.id) || 0)) + 1;
    const created = { ...student, id: nextId, status: student.status || 'Active', enrollmentDate: new Date().toISOString().slice(0, 10) };
    saveDemoStudents([created, ...students]);
    return created;
  },
  async update(id, student) {
    if (!demoMode) return (await http.put(`/students/${id}`, student)).data;
    const students = readDemoStudents();
    const index = students.findIndex((item) => String(item.id) === String(id));
    if (index < 0) throw new Error('Student not found.');
    students[index] = { ...students[index], ...student, id: students[index].id };
    saveDemoStudents(students);
    return students[index];
  },
  async remove(id) {
    if (!demoMode) {
      await http.delete(`/students/${id}`);
      return;
    }
    const students = readDemoStudents();
    if (!students.some((item) => String(item.id) === String(id))) throw new Error('Student not found.');
    saveDemoStudents(students.filter((item) => String(item.id) !== String(id)));
  },
};

export const isDemoMode = demoMode;
