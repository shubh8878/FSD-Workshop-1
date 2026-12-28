export default function StudentList({ students, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="card empty-state">
        <p>Loading students from MongoDB...</p>
      </div>
    );
  }

  if (!students.length) {
    return (
      <div className="card empty-state">
        <p>No students found. Add a student record using the form above.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="card-header">
        <h2>Enrolled Students</h2>
        <span className="pill">{students.length} total</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Roll No.</th>
              <th>Name</th>
              <th>Age</th>
              <th>Branch</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td className="mono">{student.rollNo}</td>
                <td className="strong">{student.name}</td>
                <td>{student.age}</td>
                <td>
                  <span className="branch-badge">{student.branch}</span>
                </td>
                <td className="actions-col">
                  <button
                    type="button"
                    className="btn btn-small btn-secondary"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() => onDelete(student._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
