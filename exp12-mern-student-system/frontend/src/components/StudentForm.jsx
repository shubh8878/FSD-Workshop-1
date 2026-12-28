import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  rollNo: '',
  name: '',
  age: '',
  branch: 'ECE',
};

const BRANCHES = ['ECE', 'CSE', 'IT', 'CSE-AIML', 'CSE-DS', 'ELCE', 'ME', 'EN'];

export default function StudentForm({ onSubmit, editingStudent, onCancelEdit, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        rollNo: editingStudent.rollNo || '',
        name: editingStudent.name || '',
        age: String(editingStudent.age ?? ''),
        branch: editingStudent.branch || 'ECE',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingStudent]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await onSubmit({
      rollNo: form.rollNo.trim(),
      name: form.name.trim(),
      age: Number(form.age),
      branch: form.branch.trim(),
    });
    if (ok && !editingStudent) {
      setForm(EMPTY_FORM);
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h2>{editingStudent ? 'Update Student' : 'Add New Student'}</h2>
        {editingStudent && (
          <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Roll Number</span>
          <input
            type="text"
            name="rollNo"
            placeholder="e.g. ECE301"
            value={form.rollNo}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Full Name</span>
          <input
            type="text"
            name="name"
            placeholder="e.g. Aditi Verma"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Age</span>
          <input
            type="number"
            name="age"
            min="1"
            max="120"
            placeholder="20"
            value={form.age}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Branch</span>
          <select name="branch" value={form.branch} onChange={handleChange} required>
            {BRANCHES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? 'Saving...'
            : editingStudent
              ? 'Save Changes'
              : 'Add Student'}
        </button>
      </div>
    </form>
  );
}
