const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

async function parseResponse(res, fallbackMessage) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || fallbackMessage);
  }
  return data;
}

export async function getStudents() {
  const res = await fetch(`${API_BASE_URL}/api/students`);
  return parseResponse(res, 'Failed to fetch students');
}

export async function addStudent(student) {
  const res = await fetch(`${API_BASE_URL}/api/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  return parseResponse(res, 'Failed to add student');
}

export async function updateStudent(id, updates) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return parseResponse(res, 'Failed to update student');
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: 'DELETE',
  });
  return parseResponse(res, 'Failed to delete student');
}
