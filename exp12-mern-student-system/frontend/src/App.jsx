import { useEffect, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from './services/studentService.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });

  async function loadStudents() {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSave(payload) {
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, payload);
        setStatus({ type: 'success', message: 'Student updated successfully.' });
        setEditingStudent(null);
      } else {
        await addStudent(payload);
        setStatus({ type: 'success', message: 'Student added successfully.' });
      }
      await loadStudents();
      return true;
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setStatus({ type: '', message: '' });
    try {
      await deleteStudent(id);
      if (editingStudent?._id === id) {
        setEditingStudent(null);
      }
      setStatus({ type: 'success', message: 'Student deleted.' });
      await loadStudents();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">ABES Engineering College • FSD Workshop-I (25VA351)</p>
          <h1>Student Management System</h1>
          <p className="subtitle">
            Full-stack MERN application containerized with Docker and ready for Render deployment.
          </p>
        </div>
        <div className="stat-box">
          <span className="stat-value">{students.length}</span>
          <span className="stat-label">Records in MongoDB</span>
        </div>
      </header>

      {status.message && (
        <div className={`alert ${status.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {status.message}
        </div>
      )}

      <main className="layout">
        <StudentForm
          onSubmit={handleSave}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
          submitting={submitting}
        />
        <StudentList
          students={students}
          loading={loading}
          onEdit={(student) => setEditingStudent(student)}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}
