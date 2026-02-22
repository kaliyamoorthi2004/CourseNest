import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { isNonEmptyString } from '../context/validation';
import { v4 as uuidv4 } from 'uuid';

const Students = () => {
  const { state, dispatch } = useContext(AppContext);
  const [name, setName] = useState('');
  const [courseId, setCourseId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [error, setError] = useState('');
  const [availableBatches, setAvailableBatches] = useState([]);

  useEffect(() => {
    // update batch dropdown when course changes
    const list = state.batches.filter((b) => b.courseId === courseId);
    setAvailableBatches(list);
    setBatchId('');
  }, [courseId, state.batches]);

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!isNonEmptyString(trimmed)) {
      setError('Student name required');
      return;
    }
    if (!courseId) {
      setError('Course must be selected');
      return;
    }
    if (!batchId) {
      setError('Batch must be selected');
      return;
    }
    // duplicate check: same name and same batch
    const dup = state.students.some(
      (s) => s.name.trim().toLowerCase() === trimmed.toLowerCase() && s.batchId === batchId
    );
    if (dup) {
      setError('Student already exists in that batch');
      return;
    }
    // time conflict: for same student name, check overlapping batch times
    const selectedBatch = state.batches.find((b) => b.id === batchId);
    if (selectedBatch) {
      const conflicts = state.students.filter(
        (s) => s.name.trim().toLowerCase() === trimmed.toLowerCase() && s.batchId !== batchId
      );
      for (let s of conflicts) {
        const other = state.batches.find((b) => b.id === s.batchId);
        if (other) {
          const aStart = new Date(selectedBatch.start);
          const aEnd = new Date(selectedBatch.end);
          const bStart = new Date(other.start);
          const bEnd = new Date(other.end);
          if (aStart < bEnd && bStart < aEnd) {
            setError('Time conflict with another batch for this student');
            return;
          }
        }
      }
    }

    dispatch({
      type: 'ADD_STUDENT',
      payload: { id: uuidv4(), name: trimmed, courseId, batchId }
    });
    setName('');
    setCourseId('');
    setBatchId('');
    setError('');
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    dispatch({ type: 'DELETE_STUDENT', payload: id });
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-4 text-white" style={{
        background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3"><i className="bi bi-people-fill me-3"></i>Student Management</h1>
          <p className="fs-5" style={{ opacity: 0.95 }}>Enroll students in courses and batches. Automatic validations ensure no time conflicts or duplicate enrollments.</p>
        </div>
      </div>

      <div className="container mt-4">
        <h2 className="mb-3 text-danger">Students</h2>
        <div className="card border-danger p-4 mb-4 shadow-sm">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            placeholder="Student name"
          />
        </div>
        <div className="mb-3">
          <label className="form-label me-2">Course:</label>
          <select
            className="form-select d-inline-block w-auto"
            value={courseId}
            onChange={(e) => { setCourseId(e.target.value); setError(''); }}
          >
            <option value="">--Select--</option>
            {state.courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label me-2">Batch:</label>
          <select
            className="form-select d-inline-block w-auto"
            value={batchId}
            onChange={(e) => { setBatchId(e.target.value); setError(''); }}
            disabled={!courseId}
          >
            <option value="">--Select--</option>
            {availableBatches.map((b) => (
              <option key={b.id} value={b.id}>
                {new Date(b.start).toLocaleString()} - {new Date(b.end).toLocaleString()}
              </option>
            ))}
          </select>
        </div>
        <button className="btn btn-danger" onClick={handleAdd} disabled={!name.trim() || !courseId || !batchId}>
          Add Student
        </button>
        {error && <small className="text-danger d-block mt-2">{error}</small>}
      </div>

      {state.students.length === 0 ? (
        <div className="alert alert-danger text-center py-5">
          <i className="bi bi-inbox fs-1 mb-3 d-block"></i>
          <strong>No students enrolled yet.</strong><br />
          Start enrolling students by selecting a course and batch.
        </div>
      ) : (
        <ul className="list-group">
          {state.students.map((s) => {
          const course = state.courses.find((c) => c.id === s.courseId);
          const batch = state.batches.find((b) => b.id === s.batchId);
          return (
            <li key={s.id} className="list-group-item list-group-item-danger d-flex justify-content-between align-items-start">
              <div>
                <div className="fw-bold">{s.name}</div>
                <small>
                  {course ? course.name : '—'} -{' '}
                  {batch ? `${new Date(batch.start).toLocaleString()} → ${new Date(batch.end).toLocaleString()}` : ''}
                </small>
              </div>
              <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(s.id)}>
                Delete
              </button>
            </li>
          );
        })}
        </ul>
      )}
      </div>
    </div>
  );
};

export default Students;
